/*
 * Copyright (c) 2026 Akshay Jadhav. All Rights Reserved.
 * Author: Akshay Jadhav (akshayjadhav237237@gmail.com)
 * GitHub: https://github.com/akshayjadhav237237-cmd
 * License: Proprietary — All Rights Reserved (see LICENSE and COPYRIGHT.md).
 *
 * PROPRIETARY PORTFOLIO CODE: Unauthorized copying, cloning, modification,
 * rebranding, redistribution, or AI-assisted reproduction of this file is
 * strictly prohibited without prior written consent from Akshay Jadhav.
 */
import { useEffect, useMemo } from "react";
import { BufferAttribute, BufferGeometry, ShaderMaterial } from "three";
import { ea } from "../../math/sphere.js";
import { swatchColour } from "../../three/geometry.js";
var Ca = [
  {
    lat: 22,
    lon: -150,
    size: 170,
    swatch: "dusk-magenta",
    shade: "base",
    seed: 1.3,
  },
  {
    lat: -30,
    lon: 160,
    size: 150,
    swatch: "teal",
    shade: "base",
    seed: 4.1,
  },
  {
    lat: 48,
    lon: 70,
    size: 140,
    swatch: "sky-plum",
    shade: "light",
    seed: 7.7,
  },
  {
    lat: -12,
    lon: -40,
    size: 130,
    swatch: "teal",
    shade: "light",
    seed: 2.6,
  },
];
var wa = 360;
var Ta = 0.2;
function Ea() {
  let e = Ca.length;
  let t = new Float32Array(e * 4 * 3);
  let n = new Float32Array(e * 4 * 2);
  let r = new Float32Array(e * 4);
  let i = new Float32Array(e * 4 * 3);
  let a = new Float32Array(e * 4);
  let o = [];
  let s = [-1, -1, 1, -1, 1, 1, -1, 1];
  Ca.forEach((e, c) => {
    let l = ea(e.lat, e.lon).multiplyScalar(wa);
    let u = swatchColour(e.swatch, e.shade);
    for (let o = 0; o < 4; o++) {
      let d = c * 4 + o;
      l.toArray(t, d * 3);
      n[d * 2] = s[o * 2];
      n[d * 2 + 1] = s[o * 2 + 1];
      r[d] = e.size;
      u.toArray(i, d * 3);
      a[d] = e.seed;
    }
    o.push(c * 4, c * 4 + 1, c * 4 + 2, c * 4, c * 4 + 2, c * 4 + 3);
  });
  let c = new BufferGeometry();
  c.setAttribute("position", new BufferAttribute(t, 3));
  c.setAttribute("aCorner", new BufferAttribute(n, 2));
  c.setAttribute("aSize", new BufferAttribute(r, 1));
  c.setAttribute("aColor", new BufferAttribute(i, 3));
  c.setAttribute("aSeed", new BufferAttribute(a, 1));
  c.setIndex(o);
  return c;
}
export function SkyGlow() {
  let e = useMemo(() => Ea(), []);
  let t = useMemo(
    () =>
      new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: 2,
        uniforms: {
          uOpacity: {
            value: Ta,
          },
        },
        vertexShader: `
          attribute vec2 aCorner;
          attribute float aSize;
          attribute vec3 aColor;
          attribute float aSeed;
          varying vec2 vUv;
          varying vec3 vColor;
          varying float vSeed;
          void main() {
            vUv = aCorner;
            vColor = aColor;
            vSeed = aSeed;
            vec4 mv = modelViewMatrix * vec4( position, 1.0 );
            mv.xy += aCorner * aSize;
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: `
          uniform float uOpacity;
          varying vec2 vUv;
          varying vec3 vColor;
          varying float vSeed;
          void main() {
            vec2 p = vUv;
            float a = 0.0;
            // a few overlapping soft lobes, so each cloud is lumpy rather than a disc
            for ( int i = 0; i < 4; i ++ ) {
              float fi = float( i );
              vec2 c = 0.36 * vec2( sin( vSeed * 3.1 + fi * 2.4 ), cos( vSeed * 1.7 + fi * 1.9 ) );
              float r = 0.36 + 0.12 * sin( vSeed + fi * 1.3 );
              vec2 q = p - c;
              a += exp( -dot( q, q ) / ( r * r ) );
            }
            float ang = atan( p.y, p.x );
            float wisps = 0.75 + 0.25 * sin( ang * 3.0 + vSeed * 5.0 ) * sin( ang * 5.0 - vSeed * 2.0 + length( p ) * 6.0 );
            a *= wisps * smoothstep( 1.0, 0.5, length( p ) );
            gl_FragColor = vec4( vColor, clamp( a * 0.55, 0.0, 1.0 ) * uOpacity );
            #include <colorspace_fragment>
          }`,
      }),
    [],
  );
  useEffect(
    () => () => {
      e.dispose();
      t.dispose();
    },
    [e, t],
  );
  return <mesh geometry={e} material={t} frustumCulled={false} renderOrder={-2} />;
}
