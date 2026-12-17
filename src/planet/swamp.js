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
import {
  BufferAttribute,
  BufferGeometry,
  CircleGeometry,
  ConeGeometry,
  CylinderGeometry,
  Matrix4,
  Vector3,
} from "three";
import { ra } from "../math/sphere.js";
import { Ro } from "./biomes.js";
import { Oo } from "./config.js";
import { Cs, Ss } from "./landmarks.js";
import { li } from "./planetMesh.js";
import { bi } from "./rocks.js";
import { ac } from "./trackProps.js";
import { Mo, No, jo } from "./vegetation.js";
import { Ys, heightAt, ic } from "./world.js";
import { mergeParts, paint, paintFaces } from "../three/geometry.js";
import { hash3, mulberry32, nb } from "../three/random.js";
var Is = [0.5, 2.3, 3.6, 5.2];
function Ls(e, t) {
  let n = [0, 0.5, 0.8, 1, 1.1];
  let r = [
    ["teal", "base"],
    ["teal", "base"],
    ["teal", "light"],
    ["teal", "light"],
  ];
  let i = t + e.waterLevel;
  let a = (r, a) => {
    let o = (a / 30) * Math.PI * 2;
    let s = n[r] * Cs(o);
    return Ss(e, Math.cos(o) * s, Math.sin(o) * s, t).multiplyScalar(i);
  };
  let o = [];
  let s = [];
  let c = e.centre;
  let l = (e, t, n, r) => {
    let i = t.clone().sub(e).cross(n.clone().sub(e));
    for (let r of i.dot(c) >= 0 ? [e, t, n] : [e, n, t]) {
      o.push(r.x, r.y, r.z);
    }
    s.push(r);
  };
  for (let e = 0; e < n.length - 1; e++) {
    for (let t = 0; t < 30; t++) {
      let n = a(e, t);
      let i = a(e, t + 1);
      let o = a(e + 1, t);
      let s = a(e + 1, t + 1);
      if (e === 0) {
        l(n, o, s, r[e]);
      } else {
        l(n, o, s, r[e]);
        l(n, s, i, r[e]);
      }
    }
  }
  let u = new BufferGeometry();
  u.setAttribute("position", new BufferAttribute(new Float32Array(o), 3));
  u.computeVertexNormals();
  paintFaces(u, (e) => s[e]);
  u.computeBoundingSphere();
  return u;
}
function Rs(e, t, n) {
  return paint(new CircleGeometry(e, 9, t / 2, Math.PI * 2 - t), n, {
    rot: [-Math.PI / 2, 0, 0],
  });
}
function zs() {
  return mergeParts([
    paint(new ConeGeometry(0.055, 0.05, 6, 1, true), ["petal", "light"], {
      at: [0, 0.03, 0],
      rot: [Math.PI, 0, 0],
    }),
    paint(new ConeGeometry(0.035, 0.06, 5), ["petal", "base"], {
      at: [0, 0.035, 0],
    }),
    paint(new ConeGeometry(0.014, 0.03, 4), ["sunflower", "base"], {
      at: [0, 0.07, 0],
    }),
  ]);
}
export function Bs(e, t, n) {
  let r = t;
  let i = mulberry32(311);
  let a = [];
  let o = new Vector3();
  let s = (t, n) => Ss(e, t, n, r, o).clone();
  for (let t = 0; t < 20; t++) {
    let o = (t / 20) * Math.PI * 2 + (i() - 0.5) * 0.12;
    if (Is.some((e) => Math.abs(((o - e + Math.PI * 3) % (Math.PI * 2)) - Math.PI) < 0.12)) {
      continue;
    }
    let c = Cs(o) * (1.02 + i() * 0.06);
    let l = s(Math.cos(o) * c, Math.sin(o) * c);
    let u = No(e.east, e.north, o + Math.PI / 2);
    let d = 0.24 + i() * 0.12;
    let f = new Vector3(d, 0.28 + i() * 0.12, d * (0.65 + i() * 0.25));
    let p = Math.max(n(l), e.waterLevel + 0.01) - 0.02;
    a.push(Mo(bi("slab", t % 4, t % 3 ? "beige" : "outcrop"), jo(l, p, r, u, f)));
  }
  [
    [0.12, -0.08, 0.82, 1.05, "chunk"],
    [-0.5, 0.32, 0.3, 0.75, "boulder"],
    [0.66, 0.44, 0.2, 0.7, "boulder"],
  ].forEach(([t, i, o, c, l], u) => {
    let d = s(t, i);
    let f = new Vector3(o, o * c, o * 0.9);
    a.push(
      Mo(
        bi(l, u + 1, "beige"),
        jo(d, n(d) - 0.04, r, e.north.clone().applyAxisAngle(e.centre, u * 2.1), f),
      ),
    );
  });
  let c = zs();
  [
    [-0.75, -0.35],
    [-0.55, -0.68],
    [-0.15, -0.8],
    [0.62, -0.55],
    [0.78, -0.05],
    [-0.85, 0.2],
    [0.05, 0.72],
    [-0.25, 0.55],
  ].forEach(([t, n], o) => {
    let l = s(t, n);
    let u = No(e.east, e.north, i() * Math.PI * 2);
    let d = jo(l, e.waterLevel + 0.018, r, u);
    let f = 0.1 + i() * 0.08;
    a.push(Mo(Rs(f, 0.55, o % 3 == 0 ? ["moss", "light"] : ["leaf", "base"]), d));
    if (o === 1 || o === 4 || o === 6) {
      a.push(Mo(c, d));
    }
  });
  c.dispose();
  [
    [1.55, -0.6, 0.3],
    [1.72, -0.25, 0.18],
    [-1.4, 1.1, 0.26],
  ].forEach(([t, i, o], c) => {
    let l = s(t, i);
    let u = new Vector3(o, o * 0.8, o);
    a.push(
      Mo(
        bi("boulder", c + 2, "beige"),
        jo(l, n(l) - 0.05, r, e.east.clone().applyAxisAngle(e.centre, c), u),
      ),
    );
  });
  let l = Is.map((t, i) => {
    let a = Cs(t) * 0.98;
    let o = s(Math.cos(t) * a, Math.sin(t) * a);
    return jo(
      o,
      Math.max(n(o), e.waterLevel) - 0.03,
      r,
      No(e.east, e.north, i * 1.7),
      0.62 + (i % 2) * 0.14,
    );
  });
  return {
    body: mergeParts(a),
    water: Ls(e, r),
    reeds: l,
  };
}
var Vs = Ro.find((e) => e.id === "swamp");
var H = {
  water: 0.07,
  weight: 0.45,
  lilies: 18,
  stumps: 5,
  reeds: 70,
  ducks: 5,
  fireflies: 50,
  fireflyHeight: [0.35, 1.5],
};
function Hs(e, t = 1) {
  let n = Vs.centre;
  let [r, i] = ra(n);
  let a = e() * Math.PI * 2;
  let o = Math.sqrt(e()) * Vs.radius * t;
  return n
    .clone()
    .addScaledVector(r, Math.cos(a) * o)
    .addScaledVector(i, Math.sin(a) * o)
    .normalize();
}
var Us = (e) => heightAt(e) < H.water - 0.02;
export function Ws() {
  let { dirs, faces, elevation, weights } = li();
  let i = Ro.length;
  let a = Ro.indexOf(Vs);
  let o = Oo.radius + H.water;
  let s = [];
  let c = [];
  for (let l = 0; l < faces.length; l += 3) {
    let [u, d, f] = [faces[l], faces[l + 1], faces[l + 2]];
    if (
      !(Math.min(weights[u * i + a], weights[d * i + a], weights[f * i + a]) < H.weight) &&
      !(Math.min(elevation[u], elevation[d], elevation[f]) >= H.water)
    ) {
      for (let t of [u, d, f]) {
        s.push(dirs[t * 3] * o, dirs[t * 3 + 1] * o, dirs[t * 3 + 2] * o);
      }
      c.push(hash3(u, d, f) < 0.3 ? ["moss", "dark"] : ["teal", "dark"]);
    }
  }
  if (s.length === 0) {
    return null;
  }
  let l = new BufferGeometry();
  l.setAttribute("position", new BufferAttribute(new Float32Array(s), 3));
  l.computeVertexNormals();
  paintFaces(l, (e) => c[e]);
  l.computeBoundingSphere();
  return l;
}
function Gs(e) {
  return paint(
    nb(new CylinderGeometry(0.15, 0.21, 0.3, 6, 1), 0.04),
    (t, { normal }) =>
      normal.y > 0.7 ? ["wood", "light"] : ["wood-dark", hash3(e, t, 1) < 0.3 ? "dark" : "base"],
    {
      at: [0, 0.12, 0],
    },
  );
}
function Ks() {
  return mergeParts([
    paint(
      nb(new CylinderGeometry(0.13, 0.15, 1.2, 6, 1), 0.03),
      (e, { normal }) => (Math.abs(normal.y) > 0.7 ? ["wood", "light"] : ["wood-dark", "base"]),
      {
        at: [0, 0.08, 0],
        rot: [0, 0, Math.PI / 2],
      },
    ),
    paint(new CylinderGeometry(0.03, 0.05, 0.3, 4, 1, true), ["wood-dark", "dark"], {
      at: [0.2, 0.22, 0.04],
      rot: [0.4, 0, -0.5],
    }),
  ]);
}
export function qs2() {
  let e = Oo.radius;
  let t = mulberry32(907);
  let n = [];
  let r = zs();
  let i = 0;
  for (let a = 0; a < 400 && i < H.lilies; a++) {
    let a = Hs(t, 0.95);
    if (!Us(a) || heightAt(a) > H.water - 0.05 || ic(a)) {
      continue;
    }
    let [o, s] = ra(a);
    let c = jo(a, H.water + 0.018, e, No(o, s, t() * Math.PI * 2));
    n.push(Mo(Rs(0.11 + t() * 0.09, 0.55, i % 3 == 0 ? ["moss", "light"] : ["leaf", "base"]), c));
    if (i % 4 == 1) {
      n.push(Mo(r, c));
    }
    i++;
  }
  r.dispose();
  let a = 0;
  for (let r = 0; r < 400 && a < H.stumps; r++) {
    let r = Hs(t, 0.9);
    let i = heightAt(r);
    if (i < H.water - 0.04 || i > 0.25 || ic(r)) {
      continue;
    }
    let [o, s] = ra(r);
    let c = 0.8 + t() * 0.5;
    let l = Gs(a);
    n.push(
      Mo(
        l,
        jo(
          r,
          Math.max(i, H.water) - 0.05,
          e,
          No(o, s, t() * 6),
          new Vector3(c, c * (0.7 + t() * 0.6), c),
        ),
      ),
    );
    l.dispose();
    a++;
  }
  for (let r = 0; r < 400; r++) {
    let r = Hs(t, 0.85);
    let i = heightAt(r);
    if (i < H.water - 0.03 || i > 0.2 || Ys.trackDistance(r) < 4) {
      continue;
    }
    let [a, o] = ra(r);
    let s = Ks();
    n.push(Mo(s, jo(r, Math.max(i, H.water) - 0.06, e, No(a, o, t() * 6))));
    s.dispose();
    break;
  }
  let o = mergeParts(n);
  o.computeBoundingSphere();
  return o;
}
export function Js2() {
  let e = Oo.radius;
  let t = mulberry32(911);
  let n = [];
  let r = [];
  for (let i = 0; i < H.reeds * 40 && n.length < H.reeds; i++) {
    let i = Hs(t);
    let a = heightAt(i);
    if (
      a < H.water - 0.12 ||
      a > H.water + 0.12 ||
      ic(i) ||
      r.some((t) => t.distanceTo(i) * e < 0.36)
    ) {
      continue;
    }
    r.push(i);
    let [o, s] = ra(i);
    n.push(jo(i, Math.max(a, H.water - 0.04) - 0.03, e, No(o, s, t() * 6), 0.8 + t() * 0.45));
  }
  return n;
}
function Ys2(e, t, n, r) {
  for (let i = 0; i < 8; i++) {
    let a = Xs(e, t, n, r, (i / 8) * Math.PI * 2);
    if (!Us(a) || Ys.trackDistance(a) < 1.4) {
      return false;
    }
  }
  return true;
}
function Xs(e, t, n, r, i, a = new Vector3()) {
  let o = Oo.radius;
  return a
    .copy(e)
    .addScaledVector(t, (Math.cos(i) * r) / o)
    .addScaledVector(n, (Math.sin(i) * r) / o)
    .normalize();
}
export function Zs() {
  let e = mulberry32(919);
  let t = [];
  for (let n = 0; n < 3000 && t.length < H.ducks; n++) {
    let n = Hs(e, 1);
    let [r, i] = ra(n);
    let a = 0.22 + e() * 0.4;
    if (Ys2(n, r, i, a)) {
      if (!t.some((e) => e.centre.distanceTo(n) * Oo.radius < e.radius + a + 0.15)) {
        t.push({
          centre: n,
          east: r,
          north: i,
          radius: a,
          speed: (0.18 + e() * 0.16) * (e() < 0.5 ? -1 : 1),
          phase: e() * Math.PI * 2,
        });
      }
    }
  }
  return t;
}
var Qs = new Vector3();
var $s = new Vector3();
var ec = new Vector3();
export function tc(e, t, n = new Matrix4()) {
  let r = e.phase + t * e.speed;
  let i = Xs(e.centre, e.east, e.north, e.radius, r, Qs);
  let a = Xs(e.centre, e.east, e.north, e.radius, r + Math.sign(e.speed) * 0.05, ec);
  $s.copy(a).sub(i);
  let o = Math.sin(t * 2.1 + e.phase * 3) * 0.008;
  return n.copy(jo(i, H.water - 0.035 + o, Oo.radius, $s));
}
export function nc() {
  let e = Oo.radius;
  let t = mulberry32(929);
  let n = [];
  for (let r = 0; r < H.fireflies * 20 && n.length < H.fireflies; r++) {
    let r = Hs(t, 1.05);
    if (Ys.trackDistance(r) < 1.2) {
      continue;
    }
    let [i, a] = H.fireflyHeight;
    let o = Math.max(heightAt(r), H.water);
    let [s, c] = ra(r);
    n.push({
      home: r.clone().multiplyScalar(e + o + i + t() * (a - i)),
      east: s,
      north: c,
      size: [0.3 + t() * 0.5, 0.3 + t() * 0.5, 0.08 + t() * 0.12],
      freq: [0.2 + t() * 0.25, 0.17 + t() * 0.25, 0.4 + t() * 0.4],
      phase: t() * Math.PI * 2,
      blink: 0.25 + t() * 0.35,
    });
  }
  return n;
}
export function rc(e, t, n) {
  let r = Qs.copy(e.home).normalize();
  n.copy(e.home)
    .addScaledVector(e.east, Math.sin(t * e.freq[0] + e.phase) * e.size[0])
    .addScaledVector(e.north, Math.sin(t * e.freq[1] + e.phase * 1.7) * e.size[1])
    .addScaledVector(r, Math.sin(t * e.freq[2] + e.phase * 2.3) * e.size[2]);
  let i = 0.5 + Math.sin(t * e.blink * Math.PI * 2 + e.phase * 5) * 0.5;
  return i * i * i;
}
export function ic2(e, t, n = new Matrix4()) {
  return n.compose(e, ac, $s.set(t, t, t));
}
