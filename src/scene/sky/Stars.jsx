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
import { useThree } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import { BufferAttribute, BufferGeometry, ShaderMaterial, Vector3 } from "three";
import { na } from "../../math/sphere.js";
import { swatchColour } from "../../three/geometry.js";
import { mulberry32 } from "../../three/random.js";
import { windUniforms } from "../../three/wind.js";
var Oa = 1500;
var ka = [
  ["snow", "light", 0.55],
  ["cream", "light", 0.2],
  ["lantern", "light", 0.12],
  ["petal", "light", 0.08],
  ["teal", "light", 0.05],
];
var Aa = 0.9;
function ja() {
  let e = mulberry32(1500);
  let t = new Float32Array(Oa * 3);
  let n = new Float32Array(Oa * 3);
  let r = new Float32Array(Oa);
  let i = new Float32Array(Oa);
  let a = new Vector3();
  let o = ka.map(([e, t]) => swatchColour(e, t));
  for (let s = 0; s < Oa; s++) {
    na(e, a).multiplyScalar((0.72 + e() * 0.2) * 450);
    a.toArray(t, s * 3);
    let c = e();
    let l = 0;
    while (l < ka.length - 1 && c > ka[l][2]) {
      c -= ka[l++][2];
    }
    o[l]
      .clone()
      .multiplyScalar(Aa * (0.55 + e() * 0.45))
      .toArray(n, s * 3);
    r[s] = 1.3 + e() ** 4 * 3.2;
    i[s] = e();
  }
  let s = new BufferGeometry();
  s.setAttribute("position", new BufferAttribute(t, 3));
  s.setAttribute("aColor", new BufferAttribute(n, 3));
  s.setAttribute("aSize", new BufferAttribute(r, 1));
  s.setAttribute("aPhase", new BufferAttribute(i, 1));
  return s;
}
export function Stars() {
  let e = useThree((e) => e.viewport.dpr);
  let t = useMemo(() => ja(), []);
  let n = useMemo(
    () =>
      new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: 2,
        uniforms: {
          uTime: windUniforms.uTime,
          uScale: {
            value: e,
          },
        },
        vertexShader: `
          attribute vec3 aColor;
          attribute float aSize;
          attribute float aPhase;
          uniform float uTime, uScale;
          varying vec3 vColor;
          varying float vTwinkle;
          void main() {
            vColor = aColor;
            vTwinkle = 0.62 + 0.38 * sin( uTime * ( 0.5 + aPhase * 1.4 ) + aPhase * 40.0 );
            gl_PointSize = aSize * uScale;
            gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
          }`,
        fragmentShader: `
          varying vec3 vColor;
          varying float vTwinkle;
          void main() {
            float d = length( gl_PointCoord - 0.5 );
            float a = smoothstep( 0.5, 0.12, d ) * vTwinkle;
            gl_FragColor = vec4( vColor, a );
            #include <colorspace_fragment>
          }`,
      }),
    [e],
  );
  useEffect(() => () => t.dispose(), [t]);
  useEffect(() => () => n.dispose(), [n]);
  return <points geometry={t} material={n} frustumCulled={false} renderOrder={-1} />;
}
