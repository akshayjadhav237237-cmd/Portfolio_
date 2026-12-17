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
import { BufferAttribute, BufferGeometry, Vector3 } from "three";
import { Ro } from "./biomes.js";
import { Oo } from "./config.js";
import { ls } from "./height.js";
import { gs } from "./landmarks.js";
import { ei, qr } from "./paint.js";
import { $s, tc } from "./world.js";
import { paintFaces } from "../three/geometry.js";
import { hash3 } from "../three/random.js";
var ti = (1 + Math.sqrt(5)) / 2;
var ni = [
  -1,
  ti,
  0,
  1,
  ti,
  0,
  -1,
  -ti,
  0,
  1,
  -ti,
  0,
  0,
  -1,
  ti,
  0,
  1,
  ti,
  0,
  -1,
  -ti,
  0,
  1,
  -ti,
  ti,
  0,
  -1,
  ti,
  0,
  1,
  -ti,
  0,
  -1,
  -ti,
  0,
  1,
];
var ri = [
  0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8,
  3, 9, 4, 3, 4, 2, 3, 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1,
];
export function ii(e) {
  let t = ni;
  let n = ri;
  let r = e + 1;
  let i = [];
  let a = (e, t, n) => {
    let r = Math.hypot(e, t, n);
    i.push(e / r, t / r, n / r);
    return i.length / 3 - 1;
  };
  for (let e = 0; e < t.length; e += 3) {
    a(t[e], t[e + 1], t[e + 2]);
  }
  let o = (e, n) => t[e * 3 + n];
  let s = new Map();
  let c = (e, t, n) => {
    if (n === 0) {
      return e;
    }
    if (n === r) {
      return t;
    }
    let [c, l] = e < t ? [e, t] : [t, e];
    let u = c * 12 + l;
    let d = s.get(u);
    if (d === undefined) {
      d = i.length / 3;
      for (let e = 1; e < r; e++) {
        let t = e / r;
        a(...[0, 1, 2].map((e) => o(c, e) + (o(l, e) - o(c, e)) * t));
      }
      s.set(u, d);
    }
    return d + (e < t ? n - 1 : r - n - 1);
  };
  let l = [];
  for (let e = 0; e < n.length; e += 3) {
    let [t, i, s] = [n[e], n[e + 1], n[e + 2]];
    let u = [];
    for (let e = 0; e <= r; e++) {
      u[e] = [];
      for (let n = 0; n <= r - e; n++) {
        let l;
        l =
          n === 0
            ? c(t, i, e)
            : e === 0
              ? c(t, s, n)
              : e + n === r
                ? c(i, s, n)
                : a(
                    ...[0, 1, 2].map(
                      (a) => o(t, a) + ((o(i, a) - o(t, a)) * e + (o(s, a) - o(t, a)) * n) / r,
                    ),
                  );
        u[e][n] = l;
      }
    }
    for (let e = 0; e < r; e++) {
      for (let t = 0; t < r - e; t++) {
        l.push(u[e][t], u[e + 1][t], u[e][t + 1]);
        if (e + t < r - 1) {
          l.push(u[e + 1][t], u[e + 1][t + 1], u[e][t + 1]);
        }
      }
    }
  }
  return {
    dirs: i,
    faces: l,
  };
}
function ai2(e, t) {
  let n = e.dirs.slice();
  let r = e.dirs.length / 3;
  let i = new Map();
  let a = (e, a) => {
    let o = Math.min(e, a);
    let s = Math.max(e, a);
    let c = o * r + s;
    let l = i.get(c);
    if (l === undefined) {
      l = -1;
      if (t(o, s)) {
        let e = n[o * 3] + n[s * 3];
        let t = n[o * 3 + 1] + n[s * 3 + 1];
        let r = n[o * 3 + 2] + n[s * 3 + 2];
        let i = Math.hypot(e, t, r);
        l = n.length / 3;
        n.push(e / i, t / i, r / i);
      }
      i.set(c, l);
    }
    return l;
  };
  let o = (e, t) =>
    (n[e * 3] - n[t * 3]) ** 2 +
    (n[e * 3 + 1] - n[t * 3 + 1]) ** 2 +
    (n[e * 3 + 2] - n[t * 3 + 2]) ** 2;
  let s = [];
  let c = (...e) => s.push(...e);
  for (let t = 0; t < e.faces.length; t += 3) {
    let n = [e.faces[t], e.faces[t + 1], e.faces[t + 2]];
    let r = [a(n[0], n[1]), a(n[1], n[2]), a(n[2], n[0])];
    let i = r.filter((e) => e >= 0).length;
    if (i === 0) {
      c(n[0], n[1], n[2]);
      continue;
    }
    if (i === 3) {
      let [e, t, i] = r;
      c(n[0], e, i, e, n[1], t, i, t, n[2], e, t, i);
      continue;
    }
    let s = 0;
    while (i === 1 ? r[s] < 0 : r[(s + 2) % 3] >= 0) {
      s++;
    }
    let [l, u, d] = [n[s], n[(s + 1) % 3], n[(s + 2) % 3]];
    let f = r[s];
    if (i === 1) {
      c(l, f, d, f, u, d);
      continue;
    }
    let p = r[(s + 1) % 3];
    c(f, u, p);
    if (o(l, p) < o(f, d)) {
      c(l, f, p, l, p, d);
    } else {
      c(l, f, d, f, p, d);
    }
  }
  return {
    dirs: n,
    faces: s,
  };
}
function oi(e, t, n) {
  let r = Ro.length;
  let i = new Vector3();
  let a = ls();
  for (let o = t; o < e.length / 3; o++) {
    tc(i.fromArray(e, o * 3), a);
    n.elevation[o] = a.elevation;
    n.mountain[o] = a.mountain;
    n.terraces[o] = a.terraces;
    n.cliff[o] = a.cliff;
    n.flat[o] = a.flat;
    for (let e = 0; e < r; e++) {
      n.weights[o * r + e] = a.weights[e];
    }
  }
}
var si;
function ci() {
  if (!si) {
    let e = ii(Oo.detail);
    let t = {
      elevation: [],
      mountain: [],
      terraces: [],
      cliff: [],
      flat: [],
      weights: [],
    };
    oi(e.dirs, 0, t);
    si = {
      mesh: e,
      samples: t,
    };
  }
  return si;
}
export function li() {
  let { mesh, samples } = ci();
  return {
    dirs: mesh.dirs,
    faces: mesh.faces,
    ...samples,
  };
}
export function ui() {
  let e = Oo.radius;
  let t = Ro.length;
  let { mesh, samples } = ci();
  let i = {
    elevation: samples.elevation.slice(),
    mountain: samples.mountain.slice(),
    terraces: samples.terraces.slice(),
    cliff: samples.cliff.slice(),
    flat: samples.flat.slice(),
    weights: samples.weights.slice(),
  };
  let { elevation, mountain, terraces, cliff, flat, weights } = i;
  let d = new Uint8Array(mesh.dirs.length / 3);
  let f = new Vector3();
  for (let t of $s) {
    if (t.spec.id !== "pond") {
      continue;
    }
    let r = Math.cos((gs.shelfRadius + gs.falloff) / e);
    for (let e = 0; e < d.length; e++) {
      if (f.fromArray(mesh.dirs, e * 3).dot(t.centre) > r) {
        d[e] = 1;
      }
    }
  }
  let p = ai2(mesh, (e, t) => {
    let n = elevation[e];
    let r = elevation[t];
    return (
      d[e] === 1 ||
      d[t] === 1 ||
      Math.max(mountain[e], mountain[t]) >= Oo.refineMountain ||
      Math.abs(n - r) >= Oo.refineDrop ||
      n < Oo.refineCoast != r < Oo.refineCoast
    );
  });
  oi(p.dirs, mesh.dirs.length / 3, i);
  let { dirs, faces } = p;
  let g = dirs.length / 3;
  let _ = new Float64Array(g);
  let v = new Float64Array(g);
  for (let e = 0; e < faces.length; e += 3) {
    for (let t = 0; t < 3; t++) {
      let n = faces[e + t];
      _[n] = _[n] + elevation[faces[e + ((t + 1) % 3)]] + elevation[faces[e + ((t + 2) % 3)]];
      v[n] = v[n] + 2;
    }
  }
  let y = new Float64Array(g);
  for (let e = 0; e < g; e++) {
    y[e] = _[e] / v[e] - elevation[e];
  }
  let b = new Float64Array(g);
  for (let t = 0; t < g; t++) {
    let n = (hash3(dirs[t * 3] * e, dirs[t * 3 + 1] * e, dirs[t * 3 + 2] * e) - 0.5) * 2;
    b[t] = e + elevation[t] + n * (Oo.facetJitter + Oo.rockJitter * mountain[t]) * (1 - flat[t]);
  }
  let ee = new Float32Array(faces.length * 3);
  for (let e = 0; e < faces.length; e++) {
    let t = faces[e];
    for (let n = 0; n < 3; n++) {
      ee[e * 3 + n] = dirs[t * 3 + n] * b[t];
    }
  }
  let te = new BufferGeometry();
  te.setAttribute("position", new BufferAttribute(ee, 3));
  te.computeVertexNormals();
  let ne = new Vector3();
  let x = new Vector3();
  let re = new Vector3();
  let ie = new Vector3();
  let S = new Vector3();
  let ae = (t, n) => n.fromArray(dirs, t * 3).multiplyScalar(e + elevation[t]);
  let w = new Float64Array(t);
  paintFaces(te, (n) => {
    let [r, i, a] = [faces[n * 3], faces[n * 3 + 1], faces[n * 3 + 2]];
    ae(r, ne);
    ae(i, x);
    ae(a, re);
    ie.copy(ne)
      .add(x)
      .add(re)
      .multiplyScalar(1 / 3);
    let l = ie.length() - e;
    ie.normalize();
    S.subVectors(x, ne).cross(re.sub(ne)).normalize();
    for (let e = 0; e < t; e++) {
      w[e] = (weights[r * t + e] + weights[i * t + e] + weights[a * t + e]) / 3;
    }
    return ei({
      dir: ie,
      elevation: l,
      flatness: S.dot(ie),
      mountain: (mountain[r] + mountain[i] + mountain[a]) / 3,
      terraces: (terraces[r] + terraces[i] + terraces[a]) / 3,
      cliff: (cliff[r] + cliff[i] + cliff[a]) / 3,
      weights: w,
      curvature: (y[r] + y[i] + y[a]) / 3,
      face: n,
    });
  });
  te.computeBoundingSphere();
  return te;
}
export function di() {
  let e = Oo.radius;
  let { mesh, samples } = ci();
  let { dirs, faces } = mesh;
  let { elevation } = samples;
  let o = [];
  for (let e = 0; e < faces.length; e += 3) {
    let [t, n, r] = [faces[e], faces[e + 1], faces[e + 2]];
    if (Math.min(elevation[t], elevation[n], elevation[r]) < Oo.seaKeep) {
      o.push(t, n, r);
    }
  }
  let s = new Float32Array(o.length * 3);
  for (let t = 0; t < o.length; t++) {
    for (let n = 0; n < 3; n++) {
      s[t * 3 + n] = dirs[o[t] * 3 + n] * e;
    }
  }
  let c = new BufferGeometry();
  c.setAttribute("position", new BufferAttribute(s, 3));
  c.computeVertexNormals();
  paintFaces(c, (e) => {
    let [t, n, r] = [o[e * 3], o[e * 3 + 1], o[e * 3 + 2]];
    return qr((elevation[t] + elevation[n] + elevation[r]) / 3);
  });
  c.computeBoundingSphere();
  return c;
}
