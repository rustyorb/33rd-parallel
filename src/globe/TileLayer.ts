import * as THREE from 'three';
import { toVec } from '../utils/alignments';
import { SURFACE_GLSL, SurfaceUniforms, toThree } from './surface';

/**
 * EOxCloudless 2024: about 10 m per pixel, no key. Licensed CC BY-NC-SA 4.0, so personal and
 * non-commercial use only. For commercial use switch to the 2016 layer, `s2cloudless_3857`
 * (CC BY 4.0, paler), and change the credit to "2016 & 2017".
 */
const tileUrl = (z: number, x: number, y: number) =>
  isIce(z, y)
    ? iceUrl(z, x, y)
    : `https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2024_3857/default/g/${z}/${y}/${x}.jpg`;

/** Tiles wholly south of 60°S. EOxCloudless has nothing but blanks for Antarctica. */
const isIce = (z: number, y: number) => y / 2 ** z >= 0.7095;

/**
 * Landsat Image Mosaic of Antarctica, 1999 to 2003, 15 m per pixel, public domain. Drawn on
 * request by the USGS: a 1 km overview from afar, the natural colour scenes up close. It is
 * see-through where there is no picture, so the globe shows there.
 */
const iceUrl = (z: number, x: number, y: number) => {
  const half = 20037508.342789244;
  const w = (2 * half) / 2 ** z;
  const bbox = [x * w - half, half - (y + 1) * w, (x + 1) * w - half, half - y * w];
  const layers = z < 8 ? '31' : '62,63,64,65,66,67';
  return (
    'https://nimbus.cr.usgs.gov/arcgis/rest/services/Antarctica/USGS_EROS_Antarctica_LANDSAT/MapServer/export' +
    `?bbox=${bbox}&bboxSR=3857&imageSR=3857&size=256,256&format=png24&transparent=true&layers=show:${layers}&f=image`
  );
};

export const TILE_CREDIT = {
  text: 'EOxCloudless https://cloudless.eox.at by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2024), USGS Landsat Image Mosaic of Antarctica',
  href: 'https://cloudless.eox.at',
};

const MIN_Z = 2;
const MAX_Z = 14;
/** One pixel is already finer than the 15 m picture here. */
const MAX_ICE_Z = 12;
/** Split a tile once it covers more screen pixels than this. */
const SPLIT_PX = 420;
const MAX_LOADING = 10;
/** Levels fetched on the way down; the rest load only where they are the finest needed. */
const STEP_LEVELS = new Set([2, 5, 8, 11]);
/**
 * The host answers most requests in half a second and leaves the odd one hanging, often the same
 * tile that is quick a moment later. So give up early and ask again, waiting longer each time.
 */
const TIMEOUTS_MS = [3000, 6000, 12000];
const ICE_TIMEOUT_MS = 15000;
const RETRY_MS = 500;
const MAX_KEPT = 320;
const GRID = 12;

interface Tile {
  z: number;
  x: number;
  y: number;
  center: THREE.Vector3;
  /** Radius of a ball around the centre that holds the whole tile. */
  radius: number;
  state: 'idle' | 'loading' | 'ready';
  /** Set after a failed request, so it is not asked for again straight away. */
  notBefore: number;
  failures: number;
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial> | null;
  usedAt: number;
}

function tilePoint(z: number, x: number, y: number): THREE.Vector3 {
  const n = 2 ** z;
  const lat = (Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / n))) * 180) / Math.PI;
  return toThree(toVec(lat, (x / n) * 360 - 180));
}

/** Web-map tiles draped on the sphere, refined where the camera is close. */
export class TileLayer {
  readonly group = new THREE.Group();
  private tiles = new Map<string, Tile>();
  private loading = 0;
  private tick = 0;
  private disposed = false;
  private ahead: Tile[] = [];
  /** True while a good part of the ground in view is still missing detail. */
  pending = false;

  constructor(private uniforms: SurfaceUniforms) {}

  /** Starts loading the ground at a place before the camera gets there. */
  prefetch(lat: number, lng: number, range: number, viewHeight: number) {
    this.ahead = [];
    if (range > 2_000_000) return;
    const groundPx = (range * 0.63) / viewHeight;
    const metresAtZ0 = (40_075_000 * Math.cos((lat * Math.PI) / 180)) / 256;
    const fine = Math.min(
      lat < -60 ? MAX_ICE_Z : MAX_Z,
      Math.max(MIN_Z, Math.ceil(Math.log2(metresAtZ0 / groundPx)))
    );
    const queue: { tile: Tile; order: number }[] = [];
    for (const z of [...[...STEP_LEVELS].filter((l) => l < fine), fine]) {
      const n = 2 ** z;
      const x = Math.floor(((lng + 180) / 360) * n);
      const y = Math.floor(
        ((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2) * n
      );
      const reach = z === fine ? 2 : z > 5 ? 1 : 0;
      for (let dy = -reach; dy <= reach; dy++) {
        for (let dx = -reach; dx <= reach; dx++) {
          if (y + dy < 0 || y + dy >= n) continue;
          // Middle of the view first at every level, then outwards.
          queue.push({
            tile: this.get(z, (x + dx + n) % n, y + dy),
            order: Math.hypot(dx, dy) + (z === fine ? 0 : 0.5 * Math.sign(dx * dx + dy * dy)),
          });
        }
      }
    }
    this.ahead = queue.sort((a, b) => a.order - b.order).map((q) => q.tile);
  }

  update(
    camera: THREE.PerspectiveCamera,
    viewHeight: number,
    active: boolean,
    flying: boolean
  ) {
    this.group.visible = active;
    this.tick++;
    const now = performance.now();
    const start = (tiles: Tile[]) => {
      for (const t of tiles) {
        if (this.loading >= MAX_LOADING) return;
        if (t.state === 'idle' && now >= t.notBefore) this.load(t);
      }
    };
    for (const t of this.ahead) t.usedAt = this.tick;
    start(this.ahead);
    this.pending = false;
    if (!active) return;

    const cam = camera.position;
    const camDist = cam.length();
    const horizon = Math.acos(Math.min(1, 1 / camDist));
    const frustum = new THREE.Frustum().setFromProjectionMatrix(
      new THREE.Matrix4().multiplyMatrices(
        camera.projectionMatrix,
        camera.matrixWorldInverse
      )
    );
    const pxPerUnit = viewHeight / (2 * Math.tan((camera.fov * Math.PI) / 360));
    const ball = new THREE.Sphere();
    const wanted: Tile[] = [];
    const needed: Tile[] = [];

    const visit = (z: number, x: number, y: number) => {
      const t = this.get(z, x, y);
      const away = cam.angleTo(t.center);
      if (away > horizon + 2 * Math.asin(Math.min(1, t.radius / 2))) return;
      if (!frustum.intersectsSphere(ball.set(t.center, t.radius))) return;
      wanted.push(t);
      const near = Math.max(camDist - 1, cam.distanceTo(t.center) - t.radius);
      const px = ((t.radius * Math.SQRT2) / near) * pxPerUnit;
      const split =
        z < (isIce(z, y) ? MAX_ICE_Z : MAX_Z) && (z < MIN_Z || px > SPLIT_PX);
      if (!split || STEP_LEVELS.has(z)) needed.push(t);
      if (split) {
        for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
          visit(z + 1, x * 2 + dx, y * 2 + dy);
        }
      }
    };
    visit(0, 0, 0);

    for (const t of this.tiles.values()) if (t.mesh) t.mesh.visible = false;
    for (const t of wanted) {
      t.usedAt = this.tick;
      if (t.mesh) t.mesh.visible = true;
    }

    // Coarse tiles first so there is always something under the detail, then nearest first.
    // In flight only the coarse ones are worth it: finer ground is gone before it arrives.
    start(
      needed
        .filter((t) => t.state === 'idle' && (!flying || t.z <= 6))
        .sort(
          (a, b) =>
            a.z - b.z || cam.distanceTo(a.center) - cam.distanceTo(b.center)
        )
    );
    const missing = needed.filter((t) => t.state !== 'ready').length;
    this.pending = missing > needed.length * 0.25;
    this.evict();
  }

  dispose() {
    this.disposed = true;
    for (const t of this.tiles.values()) this.drop(t);
    this.tiles.clear();
  }

  private get(z: number, x: number, y: number): Tile {
    const key = `${z}/${x}/${y}`;
    let t = this.tiles.get(key);
    if (!t) {
      const center = tilePoint(z, x + 0.5, y + 0.5);
      const radius = Math.max(
        ...[[0, 0], [1, 0], [0, 1], [1, 1], [0.5, 0], [0.5, 1]].map(([dx, dy]) =>
          tilePoint(z, x + dx, y + dy).distanceTo(center)
        )
      );
      t = {
        z,
        x,
        y,
        center,
        radius: z === 0 ? 2 : radius,
        state: 'idle',
        notBefore: 0,
        failures: 0,
        mesh: null,
        usedAt: this.tick,
      };
      this.tiles.set(key, t);
    }
    return t;
  }

  private async load(t: Tile) {
    t.state = 'loading';
    this.loading++;
    try {
      const res = await fetch(tileUrl(t.z, t.x, t.y), {
        signal: AbortSignal.timeout(
          isIce(t.z, t.y)
            ? ICE_TIMEOUT_MS
            : TIMEOUTS_MS[Math.min(t.failures, TIMEOUTS_MS.length - 1)]
        ),
      });
      if (!res.ok) throw new Error(`tile ${res.status}`);
      const bitmap = await createImageBitmap(await res.blob(), { imageOrientation: 'flipY' });
      if (this.disposed) return bitmap.close();
      const texture = new THREE.Texture(bitmap);
      texture.flipY = false;
      texture.anisotropy = 4;
      texture.needsUpdate = true;
      t.mesh = this.build(t, texture);
      t.mesh.visible = false;
      t.state = 'ready';
      this.group.add(t.mesh);
    } catch {
      t.state = 'idle';
      t.failures++;
      t.notBefore = performance.now() + RETRY_MS * 2 ** Math.min(t.failures, 6);
    } finally {
      this.loading--;
    }
  }

  private build(t: Tile, texture: THREE.Texture) {
    const pos: number[] = [];
    const nor: number[] = [];
    const uv: number[] = [];
    const index: number[] = [];
    for (let j = 0; j <= GRID; j++) {
      for (let i = 0; i <= GRID; i++) {
        const p = tilePoint(t.z, t.x + i / GRID, t.y + j / GRID);
        nor.push(p.x, p.y, p.z);
        // Vertices are stored relative to the tile so they stay exact in 32-bit floats.
        pos.push(p.x - t.center.x, p.y - t.center.y, p.z - t.center.z);
        uv.push(i / GRID, 1 - j / GRID);
        if (i < GRID && j < GRID) {
          const a = j * (GRID + 1) + i;
          const b = a + GRID + 1;
          index.push(a, b, a + 1, b, b + 1, a + 1);
        }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(index);

    const mesh = new THREE.Mesh(
      g,
      new THREE.ShaderMaterial({
        uniforms: { ...this.uniforms, uMap: { value: texture } },
        transparent: true,
        depthTest: false,
        depthWrite: false,
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          varying vec3 vN;
          void main() {
            vUv = uv;
            vN = normal;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform sampler2D uMap;
          uniform float uTile;
          varying vec2 vUv;
          varying vec3 vN;
          ${SURFACE_GLSL}
          void main() {
            vec4 map = texture2D(uMap, vUv);
            gl_FragColor = vec4(surface(map.rgb, vec3(0.0), normalize(vN)), uTile * map.a);
          }
        `,
      })
    );
    mesh.position.copy(t.center);
    mesh.frustumCulled = false;
    // Painted coarse to fine, always between the globe (0) and the lines (100).
    mesh.renderOrder = 1 + t.z;
    return mesh;
  }

  private evict() {
    if (this.tiles.size <= MAX_KEPT) return;
    const stale = [...this.tiles.entries()]
      .filter(([, t]) => t.usedAt < this.tick && t.state !== 'loading')
      .sort((a, b) => a[1].usedAt - b[1].usedAt);
    for (const [key, t] of stale.slice(0, this.tiles.size - MAX_KEPT)) {
      this.drop(t);
      this.tiles.delete(key);
    }
  }

  private drop(t: Tile) {
    if (!t.mesh) return;
    this.group.remove(t.mesh);
    t.mesh.material.uniforms.uMap.value.dispose();
    t.mesh.material.dispose();
    t.mesh.geometry.dispose();
    t.mesh = null;
  }
}
