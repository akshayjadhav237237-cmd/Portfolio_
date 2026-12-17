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
import { Frustum, Matrix4, Sphere, Vector3 } from "three";
import { Oo } from "../planet/config.js";
import { ii, li } from "../planet/planetMesh.js";
import { Mi } from "./sunUniforms.js";
var La = {
  detail: 3,
  stand: 4.3,
  slack: 0.45,
  overhang: 0.08,
  swell: 0.1,
};
export function Ra(e, t, n, r) {
  let i = e.centres;
  let a = 0;
  let o = -2;
  for (let s = 0; s < e.count; s++) {
    let e = i[s * 3] * t + i[s * 3 + 1] * n + i[s * 3 + 2] * r;
    if (e > o) {
      o = e;
      a = s;
    }
  }
  return a;
}
var za = (e) => Math.acos(Math.min(1, Math.max(-1, e)));
function Ba(e, t, n) {
  let r = ii(La.detail);
  let i = r.dirs.length / 3;
  let a = Float32Array.from(r.dirs);
  let o = new Float32Array(i);
  let s = new Float32Array(i).fill(-Infinity);
  let c = new Float32Array(i).fill(Infinity);
  let l = t.length / 3;
  for (let e = 0; e < l; e++) {
    let r = t[e * 3];
    let l = t[e * 3 + 1];
    let u = t[e * 3 + 2];
    let d = Ra(
      {
        count: i,
        centres: a,
      },
      r,
      l,
      u,
    );
    let f = za(a[d * 3] * r + a[d * 3 + 1] * l + a[d * 3 + 2] * u);
    o[d] = Math.max(o[d], f);
    s[d] = Math.max(s[d], n[e]);
    c[d] = Math.min(c[d], n[e]);
  }
  let u = Math.sqrt((Math.PI * 4) / Math.max(l, 1));
  let d = new Float32Array(i);
  let f = new Float32Array(i * 4);
  for (let t = 0; t < i; t++) {
    o[t] = o[t] + u + La.overhang;
    s[t] = (Number.isFinite(s[t]) ? s[t] : 0) + La.slack + La.stand;
    c[t] = (Number.isFinite(c[t]) ? c[t] : 0) - La.slack;
    d[t] = za(e / (e + Math.max(0, s[t])));
    let n = e + Math.min(0, c[t]);
    let r = e + s[t];
    let i = o[t];
    let l = (n * Math.cos(i) + r) / 2;
    let p = (e) => Math.hypot(e * Math.cos(i) - l, e * Math.sin(i));
    f[t * 4] = a[t * 3] * l;
    f[t * 4 + 1] = a[t * 3 + 1] * l;
    f[t * 4 + 2] = a[t * 3 + 2] * l;
    f[t * 4 + 3] = Math.max(p(n), p(r), r - l, l - n);
  }
  let p = new Float32Array(i * i);
  for (let e = 0; e < i; e++) {
    for (let t = 0; t < i; t++) {
      p[e * i + t] = za(
        a[e * 3] * a[t * 3] + a[e * 3 + 1] * a[t * 3 + 1] + a[e * 3 + 2] * a[t * 3 + 2],
      );
    }
  }
  return {
    count: i,
    radius: e,
    centres: a,
    spread: o,
    top: s,
    bottom: c,
    reach: d,
    pair: p,
    bounds: f,
  };
}
var Va = new Sphere();
function Ha(e, t, n, r, i = false) {
  let a = e.radius;
  let o = Math.max(t.length(), a + 0.001);
  let s = t.x / o;
  let c = t.y / o;
  let l = t.z / o;
  let u = za(a / o);
  let d = e.centres;
  let f = 0;
  for (let t = 0; t < e.count; t++) {
    let o = za(d[t * 3] * s + d[t * 3 + 1] * c + d[t * 3 + 2] * l);
    let p = i ? Math.max(e.top[t] - La.stand, La.swell) : e.top[t];
    let m = o - e.spread[t] <= u + za(a / (a + Math.max(0, p)));
    if (m && n) {
      let r = e.bounds;
      Va.center.set(r[t * 4], r[t * 4 + 1], r[t * 4 + 2]);
      Va.radius = r[t * 4 + 3];
      m = n.intersectsSphere(Va);
    }
    r[t] = +!!m;
    if (m) {
      f++;
    }
  }
  return f;
}
function Ua(e, t, n, r) {
  let i = e.count;
  let a = e.centres;
  let o = new Float32Array(i);
  for (let e = 0; e < i; e++) {
    o[e] = za(a[e * 3] * n.x + a[e * 3 + 1] * n.y + a[e * 3 + 2] * n.z);
  }
  let s = 0;
  for (let n = 0; n < i; n++) {
    let a = t[n] === 1;
    for (let r = 0; !a && r < i; r++) {
      if (t[r] !== 1) {
        continue;
      }
      let s = e.spread[r] + e.spread[n];
      a = e.pair[n * i + r] <= e.reach[n] + s && o[n] <= o[r] + s;
    }
    r[n] = +!!a;
    if (a) {
      s++;
    }
  }
  return s;
}
function Wa(e, t, n) {
  let r = Math.max(t.length(), 0.000001);
  let i = Math.asin(Math.min(1, n / r));
  let a = [];
  for (let n = 0; n < e.count; n++) {
    if (
      za((e.centres[n * 3] * t.x + e.centres[n * 3 + 1] * t.y + e.centres[n * 3 + 2] * t.z) / r) <=
      e.spread[n] + i
    ) {
      a.push(n);
    }
  }
  return a;
}
var Ga = null;
export function Ka() {
  if (!Ga) {
    let { dirs, elevation } = li();
    Ga = Ba(Oo.radius, dirs, elevation);
  }
  return Ga;
}
export var B = {
  active: false,
  view: new Uint8Array(),
  ground: new Uint8Array(),
  shadow: new Uint8Array(),
  eye: new Vector3(),
};
export var qa = {
  shadows: true,
};
var Ja = new Set();
export function Ya(e) {
  Ja.add(e);
  return () => Ja.delete(e);
}
var Xa = new Frustum();
var Za = new Matrix4();
var Qa = new Uint8Array();
var $a = new Uint8Array();
var eo = new Uint8Array();
var to = (e, t) => {
  if (e.length !== t.length) {
    return true;
  }
  for (let n = 0; n < e.length; n++) {
    if (e[n] !== t[n]) {
      return true;
    }
  }
  return false;
};
export function no(e, t) {
  let n = Ka();
  if (Qa.length !== n.count) {
    Qa = new Uint8Array(n.count);
    $a = new Uint8Array(n.count);
    eo = new Uint8Array(n.count);
  }
  B.eye.setFromMatrixPosition(e.matrixWorld);
  Za.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse);
  Xa.setFromProjectionMatrix(Za);
  Ha(n, B.eye, Xa, Qa);
  Ha(n, B.eye, Xa, $a, true);
  if (qa.shadows) {
    Ua(n, Qa, Mi.uSunDir.value, eo);
  } else {
    eo.set(Qa);
  }
  let r = !B.active || to(eo, B.shadow);
  let i = !B.active || to(Qa, B.view);
  let a = !B.active || to($a, B.ground);
  if (r || i || a) {
    if (r) {
      B.shadow = eo.slice();
      t.shadowMap.needsUpdate = true;
    }
    if (i) {
      B.view = Qa.slice();
    }
    if (a) {
      B.ground = $a.slice();
    }
    B.active = true;
    Ja.forEach((e) => e());
  }
}
export function ro() {
  B.active = false;
  Ja.forEach((e) => e());
}
export function io(e) {
  if (!B.active) {
    return true;
  }
  for (let t of e) {
    if (B.shadow[t] === 1) {
      return true;
    }
  }
  return false;
}
export function ao(e) {
  if (!B.active) {
    return true;
  }
  for (let t of e) {
    if (B.view[t] === 1) {
      return true;
    }
  }
  return false;
}
export function oo(e, t) {
  return Wa(Ka(), e, t);
}
export function so(e, t, n) {
  let r = Ka().bounds;
  let i = r[e * 4] - t.x;
  let a = r[e * 4 + 1] - t.y;
  let o = r[e * 4 + 2] - t.z;
  return Math.hypot(i, a, o) - r[e * 4 + 3] <= n;
}
export var co = Oo.radius * 2.5;
export var lo = Oo.radius + 4.5;
