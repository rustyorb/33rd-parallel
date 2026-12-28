import * as THREE from 'three';
import { AtlasLine, Vec3, pointOnLine, toLatLng, toVec } from '../utils/alignments';
import { TileLayer } from './TileLayer';
import { SURFACE_GLSL, SurfaceUniforms, toThree } from './surface';

const EARTH_M = 6_371_000;
const RAD = Math.PI / 180;
const FOV = 35;
const MIN_RANGE = 900;
const MAX_RANGE = 42_000_000;

export interface GlobeCamera {
  lat: number;
  lng: number;
  /** Metres from the camera to the point it looks at. */
  range: number;
  tilt: number;
  heading: number;
}

export interface GlobeSite {
  id: string;
  name: string;
  lat: number;
  lng: number;
  color: string;
}

export interface GlobePath {
  path: Array<{ lat: number; lng: number }>;
  color: string;
  opacity: number;
  width: number;
  /** Follow the great circle between points instead of joining them as given. */
  geodesic: boolean;
}

interface EngineCallbacks {
  onCamera: (cam: GlobeCamera) => void;
  onGroundLoading: (loading: boolean) => void;
  onSite: (id: string) => void;
  onSurface: (lat: number, lng: number) => void;
  onFlightEnd: () => void;
}

interface Flight {
  from: GlobeCamera;
  to: GlobeCamera;
  fromVec: Vec3;
  toVec: Vec3;
  angle: number;
  hump: number;
  start: number;
  duration: number;
}

const RIBBON_VERTEX = /* glsl */ `
  attribute vec3 tangent3;
  attribute float side;
  attribute float width;
  attribute vec4 tint;
  attribute float along;
  uniform float uPx;
  varying vec3 vP;
  varying float vSide;
  varying vec4 vTint;
  varying float vAlong;
  void main() {
    vP = position;
    vSide = side;
    vTint = tint;
    vAlong = along;
    float d = distance(cameraPosition, position);
    vec3 p = position + cross(tangent3, position) * side * width * d * uPx * 0.5;
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
  }
`;

/** Fades anything on the far side of the Earth without needing a depth buffer. */
const HORIZON_GLSL = /* glsl */ `
  float horizon(vec3 p, vec3 cam) {
    return smoothstep(1.0, 1.0 + (length(cam) - 1.0) * 0.15, dot(p, cam));
  }
`;

function slerp(a: Vec3, b: Vec3, angle: number, t: number): Vec3 {
  if (angle < 1e-7) return b;
  const s = Math.sin(angle);
  const ka = Math.sin((1 - t) * angle) / s;
  const kb = Math.sin(t * angle) / s;
  return [a[0] * ka + b[0] * kb, a[1] * ka + b[1] * kb, a[2] * ka + b[2] * kb];
}

const lerpAngle = (a: number, b: number, t: number) =>
  a + (((((b - a) % 360) + 540) % 360) - 180) * t;

function densify(path: GlobePath['path'], geodesic: boolean): Vec3[] {
  const out: Vec3[] = [];
  for (let i = 0; i < path.length; i++) {
    const v = toVec(path[i].lat, path[i].lng);
    if (geodesic && out.length) {
      const prev = out[out.length - 1];
      const angle = Math.acos(
        Math.min(1, Math.max(-1, prev[0] * v[0] + prev[1] * v[1] + prev[2] * v[2]))
      );
      const steps = Math.ceil(angle / RAD);
      for (let k = 1; k < steps; k++) out.push(slerp(prev, v, angle, k / steps));
    }
    out.push(v);
  }
  return out;
}

function ribbonGeometry(
  strips: Array<{ points: Vec3[]; color: string; opacity: number; width: number; along?: number[] }>
): THREE.BufferGeometry {
  const pos: number[] = [];
  const tan: number[] = [];
  const side: number[] = [];
  const width: number[] = [];
  const tint: number[] = [];
  const along: number[] = [];
  const index: number[] = [];
  const c = new THREE.Color();
  for (const strip of strips) {
    // Shaders here write display values directly, so keep the hex colour as it is.
    c.setStyle(strip.color.slice(0, 7), THREE.LinearSRGBColorSpace);
    const pts = strip.points.map(toThree);
    const base = pos.length / 3;
    pts.forEach((p, i) => {
      const t = pts[Math.min(i + 1, pts.length - 1)]
        .clone()
        .sub(pts[Math.max(i - 1, 0)])
        .normalize();
      for (const s of [-1, 1]) {
        pos.push(p.x, p.y, p.z);
        tan.push(t.x, t.y, t.z);
        side.push(s);
        width.push(strip.width);
        tint.push(c.r, c.g, c.b, strip.opacity);
        along.push(strip.along?.[i] ?? 0);
      }
      if (i > 0) {
        const a = base + (i - 1) * 2;
        index.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
    });
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('tangent3', new THREE.Float32BufferAttribute(tan, 3));
  g.setAttribute('side', new THREE.Float32BufferAttribute(side, 1));
  g.setAttribute('width', new THREE.Float32BufferAttribute(width, 1));
  g.setAttribute('tint', new THREE.Float32BufferAttribute(tint, 4));
  g.setAttribute('along', new THREE.Float32BufferAttribute(along, 1));
  g.setIndex(index);
  return g;
}

/**
 * A self-contained Earth that needs no API key: NASA day and night imagery from orbit, Sentinel-2
 * satellite tiles up close, lit by the real position of the sun.
 *
 * The Earth is a convex ball, so nothing here uses the depth buffer. Layers are painted in order
 * and anything past the horizon is faded in the shader, which keeps lines and tiles stable from
 * 42,000 km down to 900 m.
 */
export class GlobeEngine {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(FOV, 1, 0.001, 20);
  private tiles: TileLayer;
  private raf = 0;
  private lastFrame = performance.now();
  private resizeObserver: ResizeObserver;
  private abort = new AbortController();

  private cam: GlobeCamera;
  private wantRange: number;
  private flight: Flight | null = null;
  private orbit: { startHeading: number; start: number } | null = null;
  private drift: boolean;
  private velocity = { x: 0, y: 0 };
  private pointers = new Map<number, { x: number; y: number }>();
  private pinch = 0;
  private dragged = 0;
  /** False once someone takes the camera while a line plays, until the next play. */
  private follow = true;
  private hoverId: string | null = null;
  private lastReport = { at: 0, key: '' };

  private uniforms: SurfaceUniforms;
  private shared = {
    uPx: { value: 0.001 },
    uCam: { value: new THREE.Vector3() },
    uTime: { value: 0 },
    uDpr: { value: 1 },
    uHead: { value: -1 },
    uSpan: { value: 0 },
  };
  private maskTarget = 0;
  /** Pixels covered by panels; the globe centres itself in what is left. */
  private inset = { x: 0, y: 0 };
  private insetTarget = { x: 0, y: 0 };

  private paths: THREE.Mesh | null = null;
  private lineMesh: THREE.Mesh | null = null;
  private points: THREE.Points | null = null;
  private pathMaterial: THREE.ShaderMaterial;
  private lineMaterial: THREE.ShaderMaterial;
  private pointMaterial: THREE.ShaderMaterial;

  private sites: GlobeSite[] = [];
  private siteVecs: THREE.Vector3[] = [];
  private line: AtlasLine | null = null;
  private lineIds = new Set<string>();
  private activeId: string | null = null;
  private probe: { lat: number; lng: number; label: string } | null = null;
  private labels: HTMLDivElement[] = [];

  /** Degrees along the current line that the playing pulse has reached, or null. */
  headDeg: () => number | null = () => null;

  constructor(
    private host: HTMLElement,
    private labelHost: HTMLElement,
    start: GlobeCamera,
    private callbacks: EngineCallbacks
  ) {
    this.cam = { ...start };
    this.wantRange = start.range;
    this.drift = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setClearColor(0x04060b);
    this.renderer.domElement.style.touchAction = 'none';
    host.appendChild(this.renderer.domElement);
    this.shared.uDpr.value = this.renderer.getPixelRatio();

    const loader = new THREE.TextureLoader();
    const load = (url: string) => {
      const t = loader.load(url);
      t.anisotropy = 8;
      t.wrapS = THREE.RepeatWrapping;
      return t;
    };
    this.uniforms = {
      uSun: { value: new THREE.Vector3(1, 0, 0) },
      uCam: this.shared.uCam,
      uGround: { value: 0 },
      uTile: { value: 0 },
      uMask: { value: 0 },
    };

    this.addStars();
    this.addAtmosphere();
    const earth = new THREE.Mesh(
      new THREE.SphereGeometry(1, 256, 128),
      new THREE.ShaderMaterial({
        uniforms: {
          ...this.uniforms,
          uDay: { value: load('/textures/earth-day.jpg') },
          uNight: { value: load('/textures/earth-night.jpg') },
        },
        // Opaque, but three.js only honours the paint order within its transparent pass.
        transparent: true,
        depthTest: false,
        depthWrite: false,
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          varying vec3 vN;
          void main() {
            vUv = uv;
            vN = normalize(position);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform sampler2D uDay;
          uniform sampler2D uNight;
          varying vec2 vUv;
          varying vec3 vN;
          ${SURFACE_GLSL}
          void main() {
            vec3 lights = texture2D(uNight, vUv).rgb;
            gl_FragColor = vec4(surface(texture2D(uDay, vUv).rgb, lights, normalize(vN)), 1.0);
          }
        `,
      })
    );
    earth.renderOrder = 0;
    this.scene.add(earth);

    this.tiles = new TileLayer(this.uniforms);
    this.scene.add(this.tiles.group);

    const overlay = {
      transparent: true,
      depthTest: false,
      depthWrite: false,
      side: THREE.DoubleSide,
    };
    this.pathMaterial = new THREE.ShaderMaterial({
      ...overlay,
      uniforms: this.shared,
      vertexShader: RIBBON_VERTEX,
      fragmentShader: /* glsl */ `
        uniform vec3 uCam;
        varying vec3 vP;
        varying float vSide;
        varying vec4 vTint;
        ${HORIZON_GLSL}
        void main() {
          float edge = 1.0 - smoothstep(0.45, 1.0, abs(vSide));
          gl_FragColor = vec4(vTint.rgb, vTint.a * edge * horizon(normalize(vP), uCam));
        }
      `,
    });
    this.lineMaterial = new THREE.ShaderMaterial({
      ...overlay,
      uniforms: this.shared,
      vertexShader: RIBBON_VERTEX,
      fragmentShader: /* glsl */ `
        uniform vec3 uCam;
        uniform float uHead;
        uniform float uSpan;
        varying vec3 vP;
        varying float vSide;
        varying float vAlong;
        ${HORIZON_GLSL}
        void main() {
          float r = abs(vSide);
          float core = 1.0 - smoothstep(0.10, 0.24, r);
          float glow = pow(1.0 - r, 3.0) * 0.45;
          // The walked stretch is solid; the empty remainder of the circle is a faint dash.
          float walked = step(vAlong, uSpan);
          float dash = step(0.5, fract(vAlong * 0.5)) * 0.3;
          float a = (core + glow) * mix(dash, 0.85, walked);
          vec3 col = vec3(0.98, 0.90, 0.70);
          if (uHead >= 0.0) {
            float behind = uHead - vAlong;
            float tail = behind >= 0.0 ? exp(-behind / 9.0) : exp(behind * 2.5);
            a = a * 0.5 + (core + glow * 2.2) * tail;
            col = mix(col, vec3(1.0), tail * 0.7);
          }
          gl_FragColor = vec4(col, min(a, 1.0) * horizon(normalize(vP), uCam));
        }
      `,
    });
    this.pointMaterial = new THREE.ShaderMaterial({
      ...overlay,
      uniforms: this.shared,
      vertexShader: /* glsl */ `
        attribute vec3 tint;
        attribute float mode;
        attribute float ping;
        uniform vec3 uCam;
        uniform float uTime;
        uniform float uDpr;
        varying vec3 vTint;
        varying float vMode;
        varying float vPing;
        varying float vShow;
        varying float vSize;
        ${HORIZON_GLSL}
        void main() {
          vTint = tint;
          vMode = mode;
          vPing = clamp(1.0 - (uTime - ping) / 1.1, 0.0, 1.0);
          vShow = horizon(position, uCam);
          vSize = mode > 1.5 ? 26.0 : (mode > 0.5 ? 15.0 : 9.0);
          if (vPing > 0.0) vSize = 58.0;
          gl_PointSize = vSize * uDpr;
          gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
          if (vShow <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vTint;
        varying float vMode;
        varying float vPing;
        varying float vShow;
        varying float vSize;
        void main() {
          float r = length(gl_PointCoord - 0.5) * vSize;
          float dotR = vMode > 0.5 ? 4.2 : 2.9;
          float disc = 1.0 - smoothstep(dotR - 0.6, dotR + 0.6, r);
          float rim = 1.0 - smoothstep(dotR + 0.6, dotR + 1.7, r);
          vec3 col = mix(vec3(0.02, 0.03, 0.05), vMode > 1.5 ? vec3(1.0) : vTint, disc);
          float a = max(disc, rim * 0.8);
          if (vMode > 1.5) {
            float ring = 1.0 - smoothstep(0.6, 1.6, abs(r - 9.5));
            col = mix(col, vTint, ring);
            a = max(a, ring);
          }
          if (vPing > 0.0) {
            float ringR = mix(28.0, 4.0, vPing);
            float ring = (1.0 - smoothstep(0.8, 2.4, abs(r - ringR))) * vPing;
            col = mix(col, vec3(1.0, 0.95, 0.8), max(ring, disc * vPing));
            a = max(a, ring);
          }
          if (a < 0.01) discard;
          gl_FragColor = vec4(col, a * vShow);
        }
      `,
    });

    this.bindPointer();
    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(host);
    this.resize();
    this.raf = requestAnimationFrame(this.frame);
  }

  dispose() {
    cancelAnimationFrame(this.raf);
    this.abort.abort();
    this.resizeObserver.disconnect();
    this.tiles.dispose();
    this.scene.traverse((o) => {
      if (o instanceof THREE.Mesh || o instanceof THREE.Points) {
        o.geometry.dispose();
        const material = o.material as THREE.ShaderMaterial;
        for (const u of Object.values(material.uniforms ?? {})) {
          if (u.value instanceof THREE.Texture) u.value.dispose();
        }
        material.dispose();
      }
    });
    this.renderer.dispose();
    this.renderer.domElement.remove();
    this.labelHost.replaceChildren();
  }

  // ---- What to show -------------------------------------------------------------------------

  setSun(lat: number, lng: number) {
    this.uniforms.uSun.value.copy(toThree(toVec(lat, lng)));
  }

  /** 0 shows the whole Earth, 1 leaves only the 32°N–34°N band lit. */
  setMask(amount: number) {
    this.maskTarget = amount;
  }

  setInsets(left: number, right: number, bottom: number) {
    this.insetTarget = { x: (right - left) / 2, y: bottom / 2 };
  }

  setPaths(paths: GlobePath[]) {
    if (this.paths) {
      this.scene.remove(this.paths);
      this.paths.geometry.dispose();
      this.paths = null;
    }
    if (!paths.length) return;
    this.paths = new THREE.Mesh(
      ribbonGeometry(
        paths.map((p) => ({ ...p, points: densify(p.path, p.geodesic) }))
      ),
      this.pathMaterial
    );
    this.paths.frustumCulled = false;
    this.paths.renderOrder = 100;
    this.scene.add(this.paths);
  }

  setLine(line: AtlasLine | null) {
    this.line = line;
    this.lineIds = new Set(line?.hits.map((h) => h.site.id));
    if (this.lineMesh) {
      this.scene.remove(this.lineMesh);
      this.lineMesh.geometry.dispose();
      this.lineMesh = null;
    }
    if (line) {
      const along = Array.from({ length: 361 }, (_, i) => i);
      this.lineMesh = new THREE.Mesh(
        ribbonGeometry([
          {
            points: along.map((d) => pointOnLine(line, d)),
            along,
            color: '#ffffff',
            opacity: 1,
            width: 18,
          },
        ]),
        this.lineMaterial
      );
      this.lineMesh.frustumCulled = false;
      this.lineMesh.renderOrder = 101;
      this.scene.add(this.lineMesh);
      this.shared.uSpan.value = line.spanDeg;
    }
    this.refreshModes();
  }

  setSites(sites: GlobeSite[]) {
    this.sites = sites;
    this.siteVecs = sites.map((s) => toThree(toVec(s.lat, s.lng)));
    if (this.points) {
      this.scene.remove(this.points);
      this.points.geometry.dispose();
    }
    const c = new THREE.Color();
    const g = new THREE.BufferGeometry().setFromPoints(this.siteVecs);
    g.setAttribute(
      'tint',
      new THREE.Float32BufferAttribute(
        sites.flatMap((s) => {
          c.setStyle(s.color, THREE.LinearSRGBColorSpace);
          return [c.r, c.g, c.b];
        }),
        3
      )
    );
    g.setAttribute('mode', new THREE.Float32BufferAttribute(new Float32Array(sites.length), 1));
    g.setAttribute(
      'ping',
      new THREE.Float32BufferAttribute(new Float32Array(sites.length).fill(-10), 1)
    );
    this.points = new THREE.Points(g, this.pointMaterial);
    this.points.frustumCulled = false;
    this.points.renderOrder = 102;
    this.scene.add(this.points);
    this.refreshModes();
  }

  setActive(id: string | null, probe: { lat: number; lng: number; label: string } | null) {
    this.activeId = id;
    this.probe = probe;
    this.refreshModes();
  }

  /** Sends a ring out from a site, as the pulse reaches it. */
  ping(id: string) {
    const i = this.sites.findIndex((s) => s.id === id);
    if (i < 0 || !this.points) return;
    const attr = this.points.geometry.getAttribute('ping') as THREE.BufferAttribute;
    attr.setX(i, this.shared.uTime.value);
    attr.needsUpdate = true;
  }

  private groundLoading = false;

  private refreshModes() {
    if (!this.points) return;
    const attr = this.points.geometry.getAttribute('mode') as THREE.BufferAttribute;
    this.sites.forEach((s, i) =>
      attr.setX(i, s.id === this.activeId ? 2 : this.lineIds.has(s.id) ? 1 : 0)
    );
    attr.needsUpdate = true;
  }

  // ---- Camera -------------------------------------------------------------------------------

  flyTo(to: Partial<GlobeCamera>, duration = 2200) {
    this.settle();
    const target = { ...this.cam, ...to };
    const a = toVec(this.cam.lat, this.cam.lng);
    const b = toVec(target.lat, target.lng);
    const angle = Math.acos(
      Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))
    );
    this.tiles.prefetch(
      target.lat,
      target.lng,
      target.range,
      this.host.clientHeight
    );
    const peak = angle * EARTH_M * 1.3;
    this.flight = {
      from: { ...this.cam },
      to: target,
      fromVec: a,
      toVec: b,
      angle,
      // Long hops climb out and come back down, so the ground never streaks past.
      hump: Math.max(0, Math.log(peak / Math.max(this.cam.range, target.range))),
      start: performance.now(),
      duration: duration + angle * 500,
    };
  }

  startOrbit(to: Partial<GlobeCamera>) {
    this.settle();
    Object.assign(this.cam, to);
    this.wantRange = this.cam.range;
    this.orbit = { startHeading: this.cam.heading, start: performance.now() };
  }

  /** Stops whatever the camera is doing by itself. */
  settle() {
    this.flight = null;
    this.orbit = null;
    this.drift = false;
    this.velocity = { x: 0, y: 0 };
    this.wantRange = this.cam.range;
  }

  private moveBy(dx: number, dy: number) {
    const h = this.host.clientHeight || 1;
    const mPerPx = (this.cam.range * 2 * Math.tan((FOV * RAD) / 2)) / h;
    const degPerPx = Math.min(mPerPx / EARTH_M / RAD, 0.35);
    const hd = this.cam.heading * RAD;
    const east = -dx * Math.cos(hd) + dy * Math.sin(hd);
    const north = dy * Math.cos(hd) + dx * Math.sin(hd);
    this.cam.lat = Math.max(-89.99, Math.min(89.99, this.cam.lat + north * degPerPx));
    const lng =
      this.cam.lng + (east * degPerPx) / Math.max(0.25, Math.cos(this.cam.lat * RAD));
    this.cam.lng = ((((lng + 180) % 360) + 360) % 360) - 180;
  }

  private bindPointer() {
    const el = this.renderer.domElement;
    const opts = { signal: this.abort.signal };
    const local = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const spread = () => {
      const [a, b] = [...this.pointers.values()];
      return Math.hypot(a.x - b.x, a.y - b.y);
    };

    el.addEventListener('contextmenu', (e) => e.preventDefault(), opts);
    el.addEventListener(
      'pointerdown',
      (e) => {
        el.setPointerCapture(e.pointerId);
        this.settle();
        this.follow = false;
        this.pointers.set(e.pointerId, local(e));
        if (this.pointers.size === 1) this.dragged = 0;
        if (this.pointers.size === 2) this.pinch = spread();
      },
      opts
    );
    el.addEventListener(
      'pointermove',
      (e) => {
        const p = local(e);
        const prev = this.pointers.get(e.pointerId);
        if (!prev) {
          this.hoverId = this.pick(p.x, p.y);
          el.style.cursor = this.hoverId ? 'pointer' : 'grab';
          return;
        }
        const dx = p.x - prev.x;
        const dy = p.y - prev.y;
        this.pointers.set(e.pointerId, p);
        this.dragged += Math.hypot(dx, dy);
        if (this.pointers.size === 2) {
          const now = spread();
          if (this.pinch > 0 && now > 0) this.zoomBy(this.pinch / now);
          this.pinch = now;
          return;
        }
        if (e.shiftKey || e.buttons === 2) {
          this.cam.heading = (this.cam.heading + dx * 0.3 + 360) % 360;
          this.cam.tilt = Math.max(0, Math.min(80, this.cam.tilt - dy * 0.25));
          return;
        }
        el.style.cursor = 'grabbing';
        this.moveBy(dx, dy);
        this.velocity = { x: dx, y: dy };
      },
      opts
    );
    const release = (e: PointerEvent) => {
      const wasTap = this.pointers.size === 1 && this.dragged < 5;
      this.pointers.delete(e.pointerId);
      this.pinch = 0;
      el.style.cursor = 'grab';
      if (e.type !== 'pointerup' || !wasTap || e.button !== 0) return;
      this.velocity = { x: 0, y: 0 };
      const p = local(e);
      const id = this.pick(p.x, p.y);
      if (id) return this.callbacks.onSite(id);
      const hit = this.surfaceAt(p.x, p.y);
      if (hit) this.callbacks.onSurface(hit.lat, hit.lng);
    };
    el.addEventListener('pointerup', release, opts);
    el.addEventListener('pointercancel', release, opts);
    el.addEventListener('pointerleave', () => (this.hoverId = null), opts);
    el.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        const range = this.wantRange;
        this.settle();
        this.wantRange = range;
        this.zoomBy(Math.exp(Math.max(-120, Math.min(120, e.deltaY)) * 0.0022));
      },
      { ...opts, passive: false }
    );
  }

  private zoomBy(factor: number) {
    this.wantRange = Math.max(MIN_RANGE, Math.min(MAX_RANGE, this.wantRange * factor));
  }

  private project(v: THREE.Vector3): { x: number; y: number } | null {
    const cam = this.camera.position;
    if (v.dot(cam) < 1 + (cam.length() - 1) * 0.05) return null;
    const p = v.clone().project(this.camera);
    if (p.z > 1 || Math.abs(p.x) > 1 || Math.abs(p.y) > 1) return null;
    return {
      x: ((p.x + 1) / 2) * this.host.clientWidth,
      y: ((1 - p.y) / 2) * this.host.clientHeight,
    };
  }

  private pick(x: number, y: number): string | null {
    let best: string | null = null;
    let bestD = 13;
    this.siteVecs.forEach((v, i) => {
      const p = this.project(v);
      if (!p) return;
      const d = Math.hypot(p.x - x, p.y - y);
      if (d < bestD) {
        bestD = d;
        best = this.sites[i].id;
      }
    });
    return best;
  }

  private surfaceAt(x: number, y: number): { lat: number; lng: number } | null {
    const ndc = new THREE.Vector2(
      (x / this.host.clientWidth) * 2 - 1,
      1 - (y / this.host.clientHeight) * 2
    );
    const ray = new THREE.Raycaster();
    ray.setFromCamera(ndc, this.camera);
    const hit = ray.ray.intersectSphere(
      new THREE.Sphere(new THREE.Vector3(), 1),
      new THREE.Vector3()
    );
    return hit && toLatLng([hit.x, -hit.z, hit.y]);
  }

  // ---- Frame --------------------------------------------------------------------------------

  private resize() {
    const w = this.host.clientWidth;
    const h = this.host.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h);
    this.camera.aspect = w / h;
    this.shared.uPx.value = (2 * Math.tan((FOV * RAD) / 2)) / h;
  }

  private frame = (now: number) => {
    this.raf = requestAnimationFrame(this.frame);
    const dt = Math.min(1, (now - this.lastFrame) / 1000);
    this.lastFrame = now;
    this.shared.uTime.value += dt;
    this.stepCamera(now, dt);
    const ease = Math.min(1, dt * 5);
    this.inset.x += (this.insetTarget.x - this.inset.x) * ease;
    this.inset.y += (this.insetTarget.y - this.inset.y) * ease;
    this.placeCamera();

    const range = this.cam.range;
    const smooth = THREE.MathUtils.smoothstep;
    this.uniforms.uGround.value = 1 - smooth(range, 4e5, 2.5e6);
    this.uniforms.uTile.value = 1 - smooth(range, 2.2e6, 4.5e6);
    this.uniforms.uMask.value +=
      (this.maskTarget - this.uniforms.uMask.value) * Math.min(1, dt * 4);
    this.shared.uHead.value = this.headDeg() ?? -1;

    this.tiles.update(
      this.camera,
      this.host.clientHeight,
      this.uniforms.uTile.value > 0,
      this.flight !== null
    );
    this.renderer.render(this.scene, this.camera);
    this.placeLabels();
    this.report(now);
  };

  private stepCamera(now: number, dt: number) {
    const c = this.cam;
    const f = this.flight;
    const head = this.headDeg();
    if (head === null) this.follow = true;
    if (f) {
      const raw = Math.min(1, (now - f.start) / f.duration);
      const t = raw < 0.5 ? 4 * raw ** 3 : 1 - (-2 * raw + 2) ** 3 / 2;
      Object.assign(c, toLatLng(slerp(f.fromVec, f.toVec, f.angle, t)));
      c.range = Math.exp(
        Math.log(f.from.range) * (1 - t) +
          Math.log(f.to.range) * t +
          f.hump * Math.sin(Math.PI * t)
      );
      c.tilt = f.from.tilt + (f.to.tilt - f.from.tilt) * t;
      c.heading = (lerpAngle(f.from.heading, f.to.heading, t) + 360) % 360;
      this.wantRange = c.range;
      if (raw >= 1) {
        this.flight = null;
        this.callbacks.onFlightEnd();
      }
      return;
    }
    if (this.orbit) {
      const t = (now - this.orbit.start) / 26_000;
      c.heading = (this.orbit.startHeading + Math.min(1, t) * 360) % 360;
      if (t >= 1) {
        this.orbit = null;
        this.callbacks.onFlightEnd();
      }
      return;
    }
    if (head !== null && this.line && this.follow) {
      const here = toVec(c.lat, c.lng);
      const goal = pointOnLine(this.line, head);
      const angle = Math.acos(
        Math.min(1, here[0] * goal[0] + here[1] * goal[1] + here[2] * goal[2])
      );
      Object.assign(c, toLatLng(slerp(here, goal, angle, 1 - Math.exp(-dt * 1.8))));
    } else if (this.drift) {
      c.lng = c.lng + dt * 1.1 > 180 ? c.lng + dt * 1.1 - 360 : c.lng + dt * 1.1;
    } else if (
      this.pointers.size === 0 &&
      Math.hypot(this.velocity.x, this.velocity.y) > 0.05
    ) {
      this.moveBy(this.velocity.x, this.velocity.y);
      const keep = Math.exp(-dt * 5);
      this.velocity = { x: this.velocity.x * keep, y: this.velocity.y * keep };
    }
    c.range *= Math.exp(Math.log(this.wantRange / c.range) * Math.min(1, dt * 9));
  }

  private placeCamera() {
    const { lat, lng, range, tilt, heading } = this.cam;
    const up = toThree(toVec(lat, lng));
    const east = toThree([-Math.sin(lng * RAD), Math.cos(lng * RAD), 0]);
    const north = new THREE.Vector3().crossVectors(up, east);
    const ahead = north
      .multiplyScalar(Math.cos(heading * RAD))
      .addScaledVector(east, Math.sin(heading * RAD));
    const d = range / EARTH_M;
    const t = tilt * RAD;
    const cam = this.camera;
    cam.position
      .copy(up)
      .addScaledVector(up, d * Math.cos(t))
      .addScaledVector(ahead, -d * Math.sin(t));
    cam.up.copy(ahead).multiplyScalar(Math.cos(t)).addScaledVector(up, Math.sin(t));
    cam.lookAt(up);
    cam.near = Math.max(1e-6, (cam.position.length() - 1) * 0.1);
    const w = this.host.clientWidth;
    const h = this.host.clientHeight;
    cam.setViewOffset(w, h, this.inset.x, this.inset.y, w, h);
    cam.updateMatrixWorld();
    this.shared.uCam.value.copy(cam.position);
  }

  private report(now: number) {
    if (this.tiles.pending !== this.groundLoading) {
      this.groundLoading = this.tiles.pending;
      this.callbacks.onGroundLoading(this.groundLoading);
    }
    const c = this.cam;
    const key = `${c.lat.toFixed(4)},${c.lng.toFixed(4)},${Math.round(c.range)},${c.tilt.toFixed(1)},${c.heading.toFixed(1)}`;
    if (key === this.lastReport.key || now - this.lastReport.at < 150) return;
    this.lastReport = { at: now, key };
    this.callbacks.onCamera({ ...c });
  }

  /** Names the chosen site, the hovered site, and the line's places; every site once close in. */
  private placeLabels() {
    const want: Array<{ text: string; v: THREE.Vector3; strong: boolean }> = [];
    const add = (i: number, strong: boolean) =>
      i >= 0 && want.push({ text: this.sites[i].name, v: this.siteVecs[i], strong });
    const at = (id: string | null) => this.sites.findIndex((s) => s.id === id);
    add(at(this.activeId), true);
    if (this.hoverId !== this.activeId) add(at(this.hoverId), true);
    if (this.probe) {
      want.push({
        text: this.probe.label,
        v: toThree(toVec(this.probe.lat, this.probe.lng)),
        strong: true,
      });
    }
    this.sites.forEach((s, i) => {
      if (s.id === this.activeId || s.id === this.hoverId) return;
      if (this.lineIds.has(s.id) || this.cam.range < 2_000_000) add(i, false);
    });

    const boxes: Array<[number, number, number, number]> = [];
    let used = 0;
    for (const w of want) {
      const p = this.project(w.v);
      if (!p) continue;
      const width = w.text.length * 6.6 + 14;
      const gap = w.strong ? 15 : 9;
      const box: [number, number, number, number] = [
        p.x + gap,
        p.y - 9,
        p.x + gap + width,
        p.y + 9,
      ];
      if (boxes.some((b) => box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1])) {
        continue;
      }
      boxes.push(box);
      let el = this.labels[used];
      if (!el) {
        el = document.createElement('div');
        el.className = 'globe-label';
        this.labelHost.appendChild(el);
        this.labels[used] = el;
      }
      if (el.textContent !== w.text) el.textContent = w.text;
      el.dataset.strong = String(w.strong);
      el.style.transform = `translate(${Math.round(box[0])}px, ${Math.round(box[1])}px)`;
      el.style.display = '';
      if (++used >= 40) break;
    }
    for (let i = used; i < this.labels.length; i++) this.labels[i].style.display = 'none';
  }

  // ---- Backdrop -----------------------------------------------------------------------------

  private addStars() {
    const n = 1400;
    const pos = new Float32Array(n * 3);
    const v = new THREE.Vector3();
    for (let i = 0; i < n; i++) {
      v.randomDirection().multiplyScalar(12);
      pos.set([v.x, v.y, v.z], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const stars = new THREE.Points(
      g,
      new THREE.PointsMaterial({
        color: 0x8d97ab,
        size: 1.3,
        sizeAttenuation: false,
        transparent: true,
        opacity: 0.55,
        depthTest: false,
        depthWrite: false,
      })
    );
    stars.renderOrder = -2;
    this.scene.add(stars);
  }

  private addAtmosphere() {
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(1.2, 64, 32),
      new THREE.ShaderMaterial({
        uniforms: { uSun: this.uniforms.uSun, uCam: this.shared.uCam },
        side: THREE.BackSide,
        transparent: true,
        depthTest: false,
        depthWrite: false,
        vertexShader: /* glsl */ `
          varying vec3 vP;
          void main() {
            vP = position;
            gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uSun;
          uniform vec3 uCam;
          varying vec3 vP;
          void main() {
            vec3 ray = normalize(vP - uCam);
            vec3 closest = uCam - ray * dot(uCam, ray);
            float h = length(closest) - 1.0;
            float s = dot(normalize(closest), uSun);
            float lit = smoothstep(-0.25, 0.35, s);
            vec3 col = mix(vec3(0.95, 0.52, 0.22), vec3(0.36, 0.60, 0.95), smoothstep(-0.05, 0.4, s));
            gl_FragColor = vec4(col, exp(-max(h, 0.0) * 42.0) * (0.06 + 0.7 * lit));
          }
        `,
      })
    );
    mesh.renderOrder = -1;
    mesh.frustumCulled = false;
    this.scene.add(mesh);
  }
}
