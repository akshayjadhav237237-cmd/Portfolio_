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
import { BoxGeometry, BufferAttribute, BufferGeometry, Matrix4, Quaternion, Vector3 } from "three";
import { Yy, mergeParts, paint, paintFaces } from "../three/geometry.js";
import { hash3 } from "../three/random.js";
import { _a, ba, ga } from "./route.js";
import { CAR_SCALE, Ut } from "../train/consist.js";
export var xa = {
  gauge: Ut * CAR_SCALE,
  rail: {
    width: 0.056,
    height: 0.064,
  },
  sleeper: {
    length: 0.96,
    width: 0.17,
    height: 0.056,
    gap: 0.4,
  },
  ballast: {
    top: 0.08,
    topHalf: 0.5,
    bottomHalf: 0.7,
    sink: 0.08,
  },
  deckFrom: 0.08,
  stringer: {
    width: 0.12,
    height: 0.12,
  },
  guard: {
    offset: 0.41,
    width: 0.07,
    height: 0.05,
  },
  bent: {
    spacing: 1.2,
    minGap: 0.12,
    topHalf: 0.36,
    footHalf: 0.5,
    post: 0.075,
    sink: 0.1,
  },
  step: 2,
};
var Y = xa;
export var Sa = Y.ballast.top + Y.sleeper.height + Y.rail.height;
export function Ca(e, t) {
  let n = new Float64Array(e.count);
  for (let r = 0; r < e.count; r++) {
    n[r] = e.heights[r] - t(e.dirs[r]);
  }
  return n;
}
function wa(e, t) {
  let n = e.count;
  let r = (e) => t[((e % n) + n) % n] >= Y.deckFrom;
  let i = 0;
  while (r(i) && i < n) {
    i++;
  }
  if (i === n) {
    return [
      {
        s0: 0,
        s1: e.length,
      },
    ];
  }
  let a = [];
  for (let t = 0; t < n; t++) {
    let n = i + t;
    if (!r(n) || r(n - 1)) {
      continue;
    }
    let o = n;
    while (r(o + 1)) {
      o++;
    }
    a.push({
      s0: n * e.spacing,
      s1: o * e.spacing,
    });
  }
  return a;
}
export function Ta(e, t) {
  let n = [];
  for (let { s0, s1 } of wa(e, t)) {
    let a = s1 - s0;
    let o = Math.max(1, Math.ceil(a / Y.bent.spacing) + 1);
    for (let s = 0; s < o; s++) {
      let c = o === 1 ? (s0 + s1) / 2 : s0 + (a * s) / (o - 1);
      if (Ea(e, t, c) >= Y.bent.minGap) {
        n.push(ga(e, c));
      }
    }
  }
  return n;
}
export function Ea(e, t, n) {
  let r = ga(e, n) / e.spacing;
  let i = Math.floor(r) % e.count;
  let a = (i + 1) % e.count;
  return t[i] + (t[a] - t[i]) * (r - Math.floor(r));
}
var Da = class {
  pos = [];
  paints = [];
  n = new Vector3();
  e1 = new Vector3();
  e2 = new Vector3();
  quad(e, t, n, r, i, a) {
    this.n.crossVectors(this.e1.subVectors(t, e), this.e2.subVectors(n, e));
    let o = this.n.dot(i) >= 0 ? [e, t, n, e, n, r] : [e, n, t, e, r, n];
    for (let e of o) {
      this.pos.push(e.x, e.y, e.z);
    }
    this.paints.push(a, a);
  }
  build() {
    let e = new BufferGeometry();
    e.setAttribute("position", new BufferAttribute(new Float32Array(this.pos), 3));
    e.computeVertexNormals();
    return paintFaces(e, (e) => this.paints[e]);
  }
};
var X = (e, t, n) => e.position.clone().addScaledVector(e.right, t).addScaledVector(e.up, n);
function Oa(e, t, n, [r, i], [a, o], s) {
  let c = (e, t) => e.right.clone().multiplyScalar(Math.sign(t) || 1);
  if (s.top) {
    e.quad(X(t, r, o), X(t, i, o), X(n, i, o), X(n, r, o), t.up, s.top);
  }
  if (s.bottom) {
    e.quad(X(t, r, a), X(t, i, a), X(n, i, a), X(n, r, a), t.up.clone().negate(), s.bottom);
  }
  if (s.sides) {
    e.quad(X(t, r, a), X(t, r, o), X(n, r, o), X(n, r, a), c(t, -1), s.sides);
    e.quad(X(t, i, a), X(t, i, o), X(n, i, o), X(n, i, a), c(t, 1), s.sides);
  }
}
function ka(e, t) {
  let n = new Da();
  let r = Y.ballast.top + Y.sleeper.height;
  let i = r + Y.rail.height;
  for (let a = 0; a < e.count; a += Y.step) {
    let o = t[a];
    let s = t[(a + Y.step) % e.count];
    for (let e of [-1, 1]) {
      let t = (e * Y.gauge) / 2;
      Oa(n, o, s, [t - Y.rail.width / 2, t + Y.rail.width / 2], [r, i], {
        top: ["stone", "light"],
        sides: ["iron", "base"],
      });
    }
  }
  return n.build();
}
function Aa(e, t, n) {
  let r = new Da();
  let { top, topHalf, bottomHalf, sink } = Y.ballast;
  let { width, height } = Y.stringer;
  let u = e.count;
  let d = (e) => n[e % u] >= Y.deckFrom || n[(e + Y.step) % u] >= Y.deckFrom;
  for (let e = 0; e < u; e += Y.step) {
    let n = t[e];
    let f = t[(e + Y.step) % u];
    if (d(e)) {
      for (let e of [-1, 1]) {
        let t = (e * Y.gauge) / 2;
        Oa(r, n, f, [t - width / 2, t + width / 2], [top - height, top], {
          top: ["wood-dark", "base"],
          bottom: ["wood-dark", "dark"],
          sides: ["wood-dark", "base"],
        });
        let a = Y.guard;
        let o = top + Y.sleeper.height;
        Oa(r, n, f, [e * a.offset - a.width / 2, e * a.offset + a.width / 2], [o, o + a.height], {
          top: ["wood", "base"],
          sides: ["wood", "dark"],
        });
      }
      continue;
    }
    let p = ["sand", hash3(e, 3.1, 7.7) < 0.5 ? "dark" : "base"];
    r.quad(
      X(n, -topHalf, top),
      X(n, topHalf, top),
      X(f, topHalf, top),
      X(f, -topHalf, top),
      n.up,
      p,
    );
    for (let e of [-1, 1]) {
      let t = n.up.clone().addScaledVector(n.right, e);
      r.quad(
        X(n, e * topHalf, top),
        X(n, e * bottomHalf, -sink),
        X(f, e * bottomHalf, -sink),
        X(f, e * topHalf, top),
        t,
        ["stone", "base"],
      );
    }
    for (let [t, c, l] of [
      [n, d((e - Y.step + u) % u), -1],
      [f, d((e + Y.step) % u), 1],
    ]) {
      if (!c) {
        continue;
      }
      let e = t.forward.clone().multiplyScalar(l);
      r.quad(
        X(t, -bottomHalf, -sink),
        X(t, bottomHalf, -sink),
        X(t, topHalf, top),
        X(t, -topHalf, top),
        e,
        ["stone", "base"],
      );
    }
  }
  return r.build();
}
function ja(e, t, n, r) {
  let i = e.radius;
  let { topHalf, footHalf, post, sink } = Y.bent;
  let l = Y.ballast.top - Y.stringer.height;
  let u = _a();
  let d = [];
  let f = (e, t) => new BoxGeometry(1, e, t);
  for (let p of Ta(e, n)) {
    ba(e, t, p, u);
    let n = [];
    let m = [];
    for (let e of [-1, 1]) {
      let t = X(u, e * topHalf, l);
      let s = X(u, e * footHalf, 0).normalize();
      n.push(t);
      m.push(s.multiplyScalar(i + r(s) - sink));
    }
    let [h, g] = n;
    let [_, v] = m;
    for (let [e, t] of [
      [h, _],
      [g, v],
    ]) {
      d.push(paint(f(post, post), ["wood-dark", "base"], Yy(e, t, u.forward)));
    }
    let y = u.right.clone().multiplyScalar(0.1);
    d.push(
      paint(f(0.08, 0.12), ["wood-dark", "light"], Yy(h.clone().sub(y), g.clone().add(y), u.up)),
    );
    let b = Math.min(h.distanceTo(_), g.distanceTo(v));
    if (b > 0.45) {
      let e = u.forward.clone().multiplyScalar(post * 0.6);
      let t = (t, n, r) => t.clone().lerp(n, r).add(e);
      let n = Math.min(0.85, 0.9 / b + 0.25);
      d.push(paint(f(0.04, 0.03), ["wood", "base"], Yy(t(h, _, 0.08), t(g, v, n), u.forward)));
      d.push(paint(f(0.04, 0.03), ["wood", "base"], Yy(t(g, v, 0.08), t(h, _, n), u.forward)));
    }
  }
  if (d.length) {
    return mergeParts(d);
  } else {
    return null;
  }
}
export function Ma(e, t, n) {
  let r = Ca(e, n);
  let i = [ka(e, t), Aa(e, t, r)];
  let a = ja(e, t, r, n);
  if (a) {
    i.push(a);
  }
  let o = mergeParts(i);
  o.computeBoundingSphere();
  return o;
}
export function Na() {
  let { length, width, height } = Y.sleeper;
  return paint(new BoxGeometry(width, height, length), (e, { normal }) =>
    normal.y > 0.7 ? ["wood-dark", "light"] : ["wood-dark", "base"],
  );
}
export function Pa(e, t) {
  let n = Math.floor(e.length / Y.sleeper.gap);
  let r = e.length / n;
  let i = _a();
  let a = new Matrix4();
  let o = new Quaternion();
  let s = new Quaternion();
  let c = new Vector3(1, 1, 1);
  let l = new Vector3(0, 1, 0);
  return Array.from(
    {
      length: n,
    },
    (n, u) => {
      ba(e, t, u * r, i);
      a.makeBasis(i.forward, i.up, i.right);
      o.setFromRotationMatrix(a).multiply(s.setFromAxisAngle(l, (hash3(u, 1.3, 5.1) - 0.5) * 0.07));
      let d = X(i, 0, Y.ballast.top + Y.sleeper.height / 2).addScaledVector(
        i.forward,
        (hash3(u, 8.2, 0.4) - 0.5) * 0.04,
      );
      return new Matrix4().compose(d, o, c);
    },
  );
}
