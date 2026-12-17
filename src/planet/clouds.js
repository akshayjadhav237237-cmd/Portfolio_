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
import { ConeGeometry, IcosahedronGeometry, Matrix4, Quaternion, Vector3 } from "three";
import { Oo } from "./config.js";
import { Go } from "./vegetation.js";
import { mergeParts, paint } from "../three/geometry.js";
import { hash3, nb } from "../three/random.js";
export var xs = {
  count: 16,
  altitude: 6.2,
  altitudeSpread: 1.6,
  life: 46,
  lifeSpread: 30,
  fadeIn: 0.15,
  fadeOut: 0.15,
  speed: 0.32,
  step: 1.5,
  size: 1.1,
  sizeSpread: 0.8,
  cameraNear: 2.5,
  cameraFar: 6,
};
export var Ss = {
  count: 4,
  altitude: 9.5,
  altitudeSpread: 1.8,
  speed: 0.012,
  speedSpread: 0.01,
  cameraHide: 2.5,
};
var Cs = (e, t, n) => {
  let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
  return r * r * (3 - r * 2);
};
export function ws() {
  return mergeParts(
    [
      [0, 0, 0, 0.75],
      [0.72, -0.1, 0.12, 0.55],
      [-0.68, -0.12, -0.05, 0.5],
      [0.2, 0.32, -0.2, 0.48],
      [-0.25, 0.05, 0.42, 0.42],
    ].map(([e, t, n, r], i) =>
      paint(
        nb(new IcosahedronGeometry(r, 0), r * 0.18),
        (e, { normal }) => ["snow", normal.y > 0.35 ? "light" : normal.y < -0.35 ? "dark" : "base"],
        {
          at: [e, t, n],
          rot: [i, i * 2, i * 3],
          scale: [1, 0.72, 1],
        },
      ),
    ),
  );
}
export function Ts() {
  let e = nb(new ConeGeometry(0.62, 0.95, 6, 2), 0.12);
  let t = Go(1).scale(0.32, 0.32, 0.32).translate(0.12, 0.04, -0.05);
  return mergeParts([
    paint(
      e,
      (e, { normal }) =>
        normal.y > 0.8
          ? ["meadow", "base"]
          : normal.y > 0
            ? ["soil", "base"]
            : ["stone", normal.x > 0 ? "base" : "dark"],
      {
        at: [0, -0.47, 0],
        rot: [Math.PI, 0, 0],
      },
    ),
    paint(nb(new IcosahedronGeometry(0.16, 0), 0.04), ["moss", "base"], {
      at: [-0.22, 0.06, 0.18],
    }),
    t,
  ]);
}
var Es = new Vector3();
var Ds = new Vector3();
export function Os(e, t, n, r, i) {
  let a = xs.life + hash3(e, 1.7, 3.1) * xs.lifeSpread;
  let o = t + hash3(e, 5.3, 0.9) * a;
  let s = Math.floor(o / a);
  let c = o / a - s;
  let l = hash3(e, s, 2.2) * 2 - 1;
  let u = hash3(s, e, 7.7) * Math.PI * 2;
  let d = Math.sqrt(1 - l * l);
  Es.set(d * Math.cos(u), l, d * Math.sin(u));
  let f = Oo.radius + xs.altitude + hash3(e, s, 9.4) * xs.altitudeSpread;
  let p = i.position.copy(Es);
  let m = (xs.speed * r) / f;
  for (let e = c * a; e > 1e-9; e -= xs.step) {
    let t = Math.min(xs.step, e);
    Ds.copy(n).addScaledVector(p, -n.dot(p));
    p.addScaledVector(Ds, m * t).normalize();
  }
  p.multiplyScalar(f);
  i.scale = xs.size + hash3(e, s, 4.4) * xs.sizeSpread;
  i.fade = Cs(0, xs.fadeIn, c) * (1 - Cs(1 - xs.fadeOut, 1, c));
  return i;
}
export function ks(e) {
  return Cs(xs.cameraNear, xs.cameraFar, e);
}
export function As() {
  return Array.from(
    {
      length: Ss.count,
    },
    (e, t) => {
      let n = hash3(t, 3.3, 8.8) * 2 - 1;
      let r = hash3(t, 6.1, 1.4) * Math.PI * 2;
      let i = Math.sqrt(1 - n * n);
      let a = new Vector3(i * Math.cos(r), n, i * Math.sin(r));
      let o = Math.abs(a.y) < 0.9 ? new Vector3(0, 1, 0) : new Vector3(1, 0, 0);
      return {
        axis: a,
        start: new Vector3().crossVectors(a, o).normalize(),
        radius: Oo.radius + Ss.altitude + hash3(t, 2.9, 5.5) * Ss.altitudeSpread,
        speed: (Ss.speed + hash3(t, 7.2, 4.6) * Ss.speedSpread) * (t % 2 ? -1 : 1),
        phase: hash3(t, 0.6, 9.9) * Math.PI * 2,
      };
    },
  );
}
var js = new Quaternion();
var Ms = new Vector3();
var Ns = new Vector3(0, 1, 0);
var Ps = new Vector3(1, 1, 1);
export function Fs(e, t, n = new Matrix4()) {
  Ms.copy(e.start).applyAxisAngle(e.axis, e.phase + t * e.speed);
  let r = Math.sin(t * 0.5 + e.phase * 3) * 0.12;
  js.setFromUnitVectors(Ns, Ms);
  return n.compose(Ms.clone().multiplyScalar(e.radius + r), js, Ps);
}
