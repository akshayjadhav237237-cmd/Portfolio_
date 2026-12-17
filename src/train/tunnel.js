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
import { BufferAttribute, BufferGeometry, Matrix4, Vector3 } from "three";
import { motion } from "../content/motion.js";
import { mergeParts, paint, roundedBox } from "../three/geometry.js";
import { hash3 } from "../three/random.js";
import { _a, ba } from "../track/route.js";
import { $t, Xt, Yt } from "./consist.js";
function Pc(e, t, n = motion.trip.tunnelFromGaps) {
  return (n * e) / t;
}
export function Fc(e, t, n) {
  if (Math.abs(e) > Pc(t, n)) {
    return "tunnel";
  } else {
    return "ride";
  }
}
function Ic(e) {
  if (e > 0) {
    return Yt;
  } else {
    return Xt;
  }
}
export function Lc(e, t, n, r) {
  return e + n * $t(n * (t - e), r);
}
export function Rc(e, t, n) {
  return Math.abs(e) * t + n;
}
export function zc(e = motion.tunnel) {
  let t = e.accelerate;
  let n = t + e.pop.duration;
  let r = n + e.fadeOut.duration;
  let i = r + e.dark / 2;
  let o = r + e.dark;
  return {
    pop: t,
    enter: n,
    dark: r,
    jump: i,
    clear: o,
    visible: o + e.fadeIn.duration,
  };
}
export function Bc(e, t, n = 0.15) {
  return e + Ic(t) + t * n;
}
export function Vc(e, t, n, r, i, a = 0.3) {
  let o = (e - t) % i;
  if (o > i / 2) {
    o -= i;
  }
  if (o < -i / 2) {
    o += i;
  }
  let l = o + Yt;
  let u = o + Xt;
  let d = n > 0 ? -r : 0;
  return u < (n > 0 ? 0 : r) + a && l > d - a;
}
export var Hc = {
  length: 7.4,
  segments: 10,
  boreHalf: 0.95,
  boreSpring: 1.1,
  hill: [
    [-2.3, -0.8],
    [-2.2, 0.6],
    [-1.8, 1.6],
    [-1, 2.3],
    [0, 2.55],
  ],
  taper: 0.2,
  jitter: 0.09,
};
function Uc() {
  let { boreHalf, boreSpring } = Hc;
  let n = [[-boreHalf, -0.05]];
  for (let r = 0; r <= 6; r++) {
    let i = Math.PI - (r * Math.PI) / 6;
    n.push([boreHalf * Math.cos(i), boreSpring + boreHalf * Math.sin(i)]);
  }
  n.push([boreHalf, -0.05]);
  return n;
}
function Wc() {
  let e = Hc.hill.map(([e, t]) => [e, t]);
  let t = e
    .slice(0, -1)
    .reverse()
    .map(([e, t]) => [-e, t]);
  return [...e, ...t];
}
function Gc(e, t, n, r, i = new Matrix4()) {
  let a = ba(e, t, n);
  let o = a.forward.clone().multiplyScalar(r);
  let s = new Vector3().crossVectors(a.up, o);
  return i.makeBasis(s, a.up, o).setPosition(a.position);
}
var Kc = (e, { normal, centroid }) =>
  normal.y > 0.55
    ? hash3(Math.round(centroid.x * 3), Math.round(centroid.z * 3), 4.1) > 0.7
      ? ["moss", "base"]
      : ["meadow", "base"]
    : centroid.y < 0.5
      ? ["soil", "base"]
      : ["moss", "dark"];
function qc(e, t) {
  let n = [];
  let r = (e, r, i) =>
    t
      ? n.push(...e.toArray(), ...i.toArray(), ...r.toArray())
      : n.push(...e.toArray(), ...r.toArray(), ...i.toArray());
  for (let t = 0; t + 1 < e.length; t++) {
    for (let n = 0; n + 1 < e[t].length; n++) {
      let i = e[t][n];
      let a = e[t][n + 1];
      let o = e[t + 1][n + 1];
      let s = e[t + 1][n];
      r(i, a, o);
      r(i, o, s);
    }
  }
  return n;
}
function Jc(e) {
  let t = new BufferGeometry();
  t.setAttribute("position", new BufferAttribute(new Float32Array(e), 3));
  return t;
}
export function Yc(e, t, n, r) {
  let i = Gc(e, t, n, r);
  let a = i.clone().invert();
  let { length, segments, taper, jitter } = Hc;
  let u = Wc();
  let d = Uc();
  let f = _a();
  let p = new Vector3();
  let m = [];
  let h = [];
  for (let i = 0; i <= segments; i++) {
    let g = i / segments;
    ba(e, t, n - r * length * g, f);
    p.crossVectors(f.up, f.forward).multiplyScalar(r);
    let _ = (e, t) =>
      f.position.clone().addScaledVector(p, e).addScaledVector(f.up, t).applyMatrix4(a);
    m.push(
      u.map(([e, t], n) => {
        let r = n === 0 || n === u.length - 1 ? 0 : (hash3(i, n, 7.3) - 0.5) * 2 * jitter;
        return _(e * (1 - g * 0.1) + r, t > 0 ? t * (1 - taper * g) + r : t);
      }),
    );
    h.push(d.map(([e, t]) => _(e, t)));
  }
  let g = [
    paint(Jc(qc(m, false)), Kc),
    paint(Jc(qc(h, true)), ["iron", "dark"]),
    paint(Jc(qc([m[0], h[0]], true)), ["stone", "base"]),
    paint(Jc(qc([m[segments], h[segments]], false)), ["soil", "base"]),
  ];
  let { boreHalf, boreSpring } = Hc;
  let y = boreHalf + 0.17;
  for (let e = 0; e <= 6; e++) {
    let t = Math.PI - (e * Math.PI) / 6;
    let n = e === 3;
    let r = n ? [0.52, 0.44, 0.3] : [0.46, 0.36, 0.3];
    g.push(
      paint(roundedBox(...r, 0.05), ["stone", n ? "light" : "base"], {
        at: [y * Math.cos(t), boreSpring + y * Math.sin(t), 0.1],
        rot: [0, 0, t - Math.PI / 2],
      }),
    );
  }
  for (let e of [-1, 1]) {
    g.push(
      paint(roundedBox(0.36, 1.25, 0.32, 0.05), ["stone", "base"], {
        at: [e * y, 0.5, 0.1],
      }),
    );
  }
  return {
    geometry: mergeParts(g),
    matrix: i,
  };
}
var Xc = {
  count: 5,
  radius: 2.8,
  drop: 0.25,
};
export function Zc(e, t, n, r, i) {
  let a = _a();
  let o = ba(e, t, n, a).position.clone();
  let s = [];
  let { count, radius, drop } = Xc;
  for (let d = 0; d < count; d++) {
    ba(e, t, n - r * Hc.length * (d / (count - 1)), a);
    let f = a.position.clone().addScaledVector(a.up, -drop).sub(o).multiplyScalar(i).add(o);
    s.push({
      centre: f,
      radius: radius * i,
    });
  }
  return s;
}
