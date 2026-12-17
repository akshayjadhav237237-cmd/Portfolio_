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
import { Vector3 } from "three";
var rb = {
  wavelength: 14,
  speed: 5,
  lean: 0.35,
  flutterSpeed: 2.6,
  flutterAmount: 0.12,
};
var ib = (Math.PI * 2) / rb.wavelength;
var ab = ib * rb.speed;
export var ob = {
  strength: 1,
  azimuthDeg: -25,
  elevationDeg: 48,
};
function sb(e, t, n = new Vector3()) {
  let r = (e * Math.PI) / 180;
  let i = (t * Math.PI) / 180;
  return n.set(Math.cos(i) * Math.sin(r), Math.sin(i), Math.cos(i) * Math.cos(r));
}
function cb(e) {
  return (
    0.5 +
    (Math.sin(e * 0.31 + 0.4) * 0.55 +
      Math.sin(e * 0.73 + 2.1) * 0.3 +
      Math.sin(e * 1.57 + 4.2) * 0.15) *
      0.5
  );
}
export var windUniforms = {
  uTime: {
    value: 0,
  },
  uWindDir: {
    value: sb(ob.azimuthDeg, ob.elevationDeg),
  },
  uWindStrength: {
    value: ob.strength,
  },
  uGust: {
    value: cb(0),
  },
};
var ub = {
  ...ob,
};
export function setWind(e) {
  Object.assign(ub, e);
  windUniforms.uWindStrength.value = ub.strength;
  sb(ub.azimuthDeg, ub.elevationDeg, windUniforms.uWindDir.value);
}
export function tickWind(e) {
  windUniforms.uTime.value += e;
  windUniforms.uGust.value = cb(windUniforms.uTime.value);
}
function pb(e, t) {
  let n = 0.5 + Math.sin(e * ib - t * ab) * 0.5;
  return n * n;
}
export function mb() {
  return {
    time: windUniforms.uTime.value,
    dir: windUniforms.uWindDir.value,
    strength: windUniforms.uWindStrength.value,
    gust: windUniforms.uGust.value,
  };
}
export function hb(e, t = mb(), n = new Vector3()) {
  let r = e.clone().normalize();
  n.copy(t.dir).addScaledVector(r, -t.dir.dot(r));
  let i = pb(e.dot(t.dir), t.time);
  let a = Math.sin(t.time * rb.flutterSpeed + e.x * 1.7 + e.y * 2.3 + e.z * 1.1);
  let o = rb.lean + (1 - rb.lean) * i * (0.35 + t.gust * 0.65) + rb.flutterAmount * a;
  return n.multiplyScalar(o * t.strength);
}
var gb = (e) => (Number.isInteger(e) ? e.toFixed(1) : String(e));
export var _b = `
uniform float uTime, uWindStrength, uGust;
uniform vec3 uWindDir;
vec3 windSway( vec3 base ) {
  vec3 up = normalize( base );
  vec3 tangent = uWindDir - dot( uWindDir, up ) * up;
  float crest = 0.5 + 0.5 * sin( dot( base, uWindDir ) * ${gb(ib)} - uTime * ${gb(ab)} );
  crest *= crest;
  float flutter = sin( uTime * ${gb(rb.flutterSpeed)} + dot( base, vec3( 1.7, 2.3, 1.1 ) ) );
  float push = ${gb(rb.lean)} + ${gb(1 - rb.lean)} * crest * ( 0.35 + 0.65 * uGust ) + ${gb(rb.flutterAmount)} * flutter;
  return tangent * push * uWindStrength;
}
`;
export var vb = {
  saturation: 0.35,
  value: 0.85,
};
