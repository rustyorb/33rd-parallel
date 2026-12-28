import * as THREE from 'three';
import { Vec3 } from '../utils/alignments';

/** Atlas vectors point z to the North Pole; three.js points y up. */
export const toThree = (v: Vec3) => new THREE.Vector3(v[0], v[2], -v[1]);

export type SurfaceUniforms = {
  uSun: { value: THREE.Vector3 };
  uCam: { value: THREE.Vector3 };
  /** 0 from orbit, 1 near the ground: fades the night side and the dark grade away. */
  uGround: { value: number };
  /** Opacity of the satellite tiles. */
  uTile: { value: number };
  /** How strongly everything outside 32°N–34°N is darkened. */
  uMask: { value: number };
};

/** Shared lighting, so the orbital imagery and the satellite tiles always match. */
export const SURFACE_GLSL = /* glsl */ `
  uniform vec3 uSun;
  uniform vec3 uCam;
  uniform float uGround;
  uniform float uMask;

  vec3 surface(vec3 day, vec3 lights, vec3 n) {
    float s = dot(n, uSun);
    float lit = max(smoothstep(-0.10, 0.22, s), uGround * 0.9);
    float grey = dot(day, vec3(0.30, 0.59, 0.11));
    vec3 graded = mix(vec3(grey), day, 0.62) * vec3(0.86, 0.92, 1.0);
    graded = mix(graded * 0.86, day, uGround);
    vec3 col = graded * mix(0.24, mix(1.12, 1.0, uGround), lit);
    // Low sun warms the edge between day and night.
    float dusk = exp(-pow((s - 0.03) * 9.0, 2.0)) * (1.0 - uGround);
    col += graded * vec3(0.55, 0.24, 0.05) * dusk;
    float city = pow(max(lights.r - 0.10, 0.0), 1.5);
    vec3 glow = vec3(1.0, 0.76, 0.40) * city * 2.6 * (1.0 - lit);

    float lat = degrees(asin(clamp(n.y, -1.0, 1.0)));
    float band = 1.0 - smoothstep(1.0, 1.06, abs(lat - 33.0));
    // The band is an orbital idea: down on the ground every place gets its true light.
    float mask = uMask * (1.0 - uGround);
    col *= mix(1.0, 1.0 - mask, 1.0 - band);
    col += graded * band * mask * 0.35;
    col += glow * mix(1.0, 0.55 + 0.45 * band, mask);

    vec3 view = normalize(uCam - n);
    float rim = pow(1.0 - max(dot(view, n), 0.0), 3.0) * (1.0 - uGround);
    col += vec3(0.22, 0.38, 0.62) * rim * smoothstep(-0.2, 0.4, s) * 0.7;
    return col;
  }
`;
