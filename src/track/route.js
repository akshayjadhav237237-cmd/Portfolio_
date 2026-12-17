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
import { CatmullRomCurve3, Vector3 } from "three";
import { ea } from "../math/sphere.js";
var aa = [
  [28.5, 13],
  [6, 0],
  [-18.6, 8],
  [-41.6, 20.8],
  [-59.4, 54.4],
  [-66.3, 111.1],
  [-61, 165.9],
  [-51.1, -153.8],
  [-39.4, -120.7],
  [-24.7, -93.3],
  [-6.2, -72.3],
  [15.8, -58.7],
  [39.6, -55.1],
  [60.9, -73.3],
  [62.5, -129.3],
  [41.6, -159.2],
  [17, -173.1],
  [-3.9, 171.7],
  [-15.2, 150.1],
  [-11.9, 125.6],
  [3.5, 103],
  [13.5, 92.5],
  [24.7, 86.7],
  [42.5, 61.5],
  [45.4, 25.6],
  [36.5, 23.5],
];
export function oa(e = aa) {
  return e.map(([e, t]) => ea(e, t));
}
function sa(e = oa()) {
  return new CatmullRomCurve3(
    e.map((e) => e.clone()),
    true,
    "centripetal",
  );
}
var ca = {
  samples: 1200,
  dense: 12000,
  bedMin: 0.35,
  smoothing: 2.4,
  levelRamp: 3.5,
  maxGrade: 0.12,
};
var la = (e, t, n) => {
  let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
  return r * r * (3 - r * 2);
};
function ua(e, t, n) {
  let r = new Int32Array(e);
  let i = new Float64Array(e);
  let a = 0;
  let o = t.length;
  for (let s = 0; s < e; s++) {
    let c = (s / e) * n;
    while (a < o - 1 && t[a + 1] <= c) {
      a++;
    }
    let l = t[a];
    let u = a + 1 < o ? t[a + 1] : n;
    r[s] = a;
    i[s] = u > l ? (c - l) / (u - l) : 0;
  }
  return {
    index: r,
    t: i,
  };
}
function da(e, t, n) {
  let r = sa(e);
  let i = [];
  for (let e = 0; e < n; e++) {
    i.push(r.getPoint(e / n).normalize());
  }
  let a = new Float64Array(n);
  for (let e = 1; e < n; e++) {
    a[e] = a[e - 1] + i[e - 1].angleTo(i[e]);
  }
  let { index, t: s } = ua(t, a, a[n - 1] + i[n - 1].angleTo(i[0]));
  return Array.from(
    {
      length: t,
    },
    (e, t) =>
      i[index[t]]
        .clone()
        .lerp(i[(index[t] + 1) % n], s[t])
        .normalize(),
  );
}
function fa(e, t) {
  let n = e.length;
  let r = Math.ceil(t * 3);
  let i = [];
  let a = 0;
  for (let e = -r; e <= r; e++) {
    let n = Math.exp(-(e * e) / (t * 2 * t));
    i.push(n);
    a += n;
  }
  let o = new Float64Array(n);
  for (let t = 0; t < n; t++) {
    let s = 0;
    for (let a = -r; a <= r; a++) {
      s += e[(((t + a) % n) + n) % n] * i[a + r];
    }
    o[t] = s / a;
  }
  return o;
}
function pa(e, t, n) {
  let r = e.length;
  for (let i = 0; i < 50; i++) {
    let i = false;
    for (let a of [1, -1]) {
      for (let o = 0; o < r; o++) {
        let s = a === 1 ? o : r - 1 - o;
        if (n[s]) {
          continue;
        }
        let c = e[(s - a + r) % r];
        let l = Math.min(c + t, Math.max(c - t, e[s]));
        if (Math.abs(l - e[s]) > 1e-9) {
          e[s] = l;
          i = true;
        }
      }
    }
    if (!i) {
      return;
    }
  }
}
export function ma(e, t) {
  let n = 0;
  let r = -2;
  for (let i = 0; i < e.length; i++) {
    let a = e[i].dot(t);
    if (a > r) {
      r = a;
      n = i;
    }
  }
  return n;
}
export function buildRoute({ controls, radius, heightAt, level = [] }) {
  let i = ca.samples * 2;
  let a = da(controls, i, ca.dense);
  let o = a[0].angleTo(a[1]) * radius;
  let s = new Float64Array(i);
  for (let e = 0; e < i; e++) {
    s[e] = Math.max(ca.bedMin, heightAt(a[e]));
  }
  let c = fa(s, ca.smoothing / o);
  pa(c, ca.maxGrade * o, new Uint8Array(i));
  let l = new Uint8Array(i);
  for (let e of level) {
    let t = ma(a, e.dir);
    let n = c[t];
    let r = Math.ceil((e.halfLength + ca.levelRamp) / o);
    for (let a = -r; a <= r; a++) {
      let r = (((t + a) % i) + i) % i;
      let s = Math.abs(a) * o;
      let u = 1 - la(e.halfLength, e.halfLength + ca.levelRamp, s);
      c[r] = c[r] + (n - c[r]) * u;
      if (s <= e.halfLength) {
        l[r] = 1;
      }
    }
  }
  pa(c, ca.maxGrade * o, l);
  let u = a.map((e, n) => e.clone().multiplyScalar(radius + c[n]));
  let d = new Float64Array(i);
  for (let e = 1; e < i; e++) {
    d[e] = d[e - 1] + u[e - 1].distanceTo(u[e]);
  }
  let f = d[i - 1] + u[i - 1].distanceTo(u[0]);
  let p = ca.samples;
  let { index, t: h } = ua(p, d, f);
  let g = [];
  let _ = new Float64Array(p);
  let v = [];
  for (let e = 0; e < p; e++) {
    let n = index[e];
    let r = (n + 1) % i;
    let o = a[n].clone().lerp(a[r], h[e]).normalize();
    _[e] = c[n] + (c[r] - c[n]) * h[e];
    g.push(o);
    v.push(o.clone().multiplyScalar(radius + _[e]));
  }
  return {
    count: p,
    dirs: g,
    heights: _,
    points: v,
    length: f,
    spacing: f / p,
    radius: radius,
  };
}
export function ga(e, t) {
  let n = t % e.length;
  if (n < 0) {
    return n + e.length;
  } else {
    return n;
  }
}
export var _a = () => ({
  position: new Vector3(),
  up: new Vector3(),
  forward: new Vector3(),
  right: new Vector3(),
});
function va(e) {
  e.forward.addScaledVector(e.up, -e.forward.dot(e.up)).normalize();
  e.right.crossVectors(e.forward, e.up).normalize();
  return e;
}
export function ya(e) {
  let { count, points } = e;
  return points.map((e, r) => {
    let i = _a();
    i.position.copy(e);
    i.up.copy(e).normalize();
    i.forward.subVectors(points[(r + 1) % count], points[(r - 1 + count) % count]);
    return va(i);
  });
}
export function ba(e, t, n, r = _a()) {
  let i = ga(e, n) / e.spacing;
  let a = Math.floor(i) % e.count;
  let o = (a + 1) % e.count;
  let s = i - Math.floor(i);
  r.position.copy(e.points[a]).lerp(e.points[o], s);
  r.up.copy(r.position).normalize();
  r.forward.copy(t[a].forward).lerp(t[o].forward, s);
  return va(r);
}
