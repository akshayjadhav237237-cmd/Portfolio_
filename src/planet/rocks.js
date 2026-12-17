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
import { Matrix4, Quaternion, Vector3 } from "three";
import { ra } from "../math/sphere.js";
import { Ro } from "./biomes.js";
import { Oo } from "./config.js";
import { Yo } from "./height.js";
import { li } from "./planetMesh.js";
import { Js, heightAt, ic } from "./world.js";
import { convexHull, mergeParts, paint } from "../three/geometry.js";
import { hash3, mulberry32 } from "../three/random.js";
var fi = new Vector3(0, 1, 0);
export function pi(e, t = 0.16) {
  let [n, r] = ra(e);
  let i = t / Oo.radius;
  let a = new Vector3();
  let o = (t, n) =>
    heightAt(
      a
        .copy(e)
        .addScaledVector(t, n * i)
        .normalize(),
    );
  let s = (o(n, 1) - o(n, -1)) / (t * 2);
  let c = (o(r, 1) - o(r, -1)) / (t * 2);
  return Math.hypot(s, c);
}
function mi(e, t = 0.2, n = new Vector3()) {
  let [r, i] = ra(e);
  let a = t / Oo.radius;
  let o = new Vector3();
  let s = (t, n) =>
    heightAt(
      o
        .copy(e)
        .addScaledVector(t, n * a)
        .normalize(),
    );
  let c = (s(r, 1) - s(r, -1)) / (t * 2);
  let l = (s(i, 1) - s(i, -1)) / (t * 2);
  return n.copy(e).addScaledVector(r, -c).addScaledVector(i, -l).normalize();
}
export function hi(e, t = 0) {
  return new Quaternion()
    .setFromUnitVectors(fi, e)
    .multiply(new Quaternion().setFromAxisAngle(fi, t));
}
export function gi(e, t, n, r, i) {
  let { a, b } = e;
  let s = b.clone().sub(a);
  let c = s.length() * n;
  let l = a.clone().add(b).normalize();
  let u = (c > 0.001 ? s.normalize() : t.clone()).addScaledVector(l, -t.dot(l)).normalize();
  let d = new Vector3().crossVectors(l, u).normalize();
  let f = e.radius + e.falloff + r;
  let p = c * 2 + Math.PI * 2 * f;
  let m = Math.max(4, Math.round(p / i));
  let h = [];
  let g = new Vector3();
  for (let e = 0; e < m; e++) {
    let t = (e / m) * p;
    if (t < c) {
      g.copy(u)
        .multiplyScalar(t - c / 2)
        .addScaledVector(d, f);
    } else if (t < c + Math.PI * f) {
      let e = (t - c) / f - Math.PI / 2;
      g.copy(u)
        .multiplyScalar(c / 2 + Math.cos(e) * f)
        .addScaledVector(d, -Math.sin(e) * f);
    } else if (t < c * 2 + Math.PI * f) {
      g.copy(u)
        .multiplyScalar(c / 2 - (t - c - Math.PI * f))
        .addScaledVector(d, -f);
    } else {
      let e = (t - c * 2 - Math.PI * f) / f + Math.PI / 2;
      g.copy(u)
        .multiplyScalar(-c / 2 + Math.cos(e) * f)
        .addScaledVector(d, -Math.sin(e) * f);
    }
    h.push(
      l
        .clone()
        .addScaledVector(g, 1 / n)
        .normalize(),
    );
  }
  return h;
}
var _i = {
  snow: {
    top: ["snow", "base"],
    side: ["snow", "base"],
    alt: ["stone", "light"],
    topFrom: 0.35,
  },
  moss: {
    top: ["moss", "base"],
    side: ["stone", "base"],
    alt: ["stone", "light"],
    topFrom: 0.6,
  },
  range: {
    top: ["stone", "light"],
    side: ["stone", "base"],
    alt: ["stone", "dark"],
    topFrom: 0.6,
  },
  rangeSnow: {
    top: ["snow", "base"],
    side: ["stone", "base"],
    alt: ["stone", "light"],
    topFrom: 0.45,
  },
  outcrop: {
    top: ["moss", "base"],
    side: ["stone", "light"],
    alt: ["stone", "base"],
    topFrom: 0.62,
  },
  beige: {
    top: ["sand", "light"],
    side: ["sand", "base"],
    alt: ["sand", "dark"],
    topFrom: 0.55,
  },
};
function vi(e, t) {
  let n = mulberry32(t * 7919 + 13);
  let r = [];
  let i = (e, t, i, a) => {
    let o = n() * Math.PI * 2;
    for (let s = 0; s < e; s++) {
      let c = o + (s / e) * Math.PI * 2 + (n() - 0.5) * 0.9;
      let l = i * (1 - a / 2 + n() * a);
      r.push(new Vector3(Math.cos(c) * l, t + (n() - 0.5) * 0.08, Math.sin(c) * l));
    }
  };
  switch (e) {
    case "chunk":
      i(5, 0, 0.5, 0.35);
      i(4, 0.38 + n() * 0.12, 0.46, 0.4);
      i(3, 0.62 + n() * 0.15, 0.24, 0.6);
      break;
    case "slab":
      i(6, 0, 0.55, 0.3);
      i(5, 0.26 + n() * 0.08, 0.5, 0.3);
      r.push(new Vector3((n() - 0.5) * 0.3, 0.32 + n() * 0.06, (n() - 0.5) * 0.3));
      break;
    case "spire":
      i(5, 0, 0.5, 0.3);
      i(4, 0.8, 0.36, 0.4);
      i(3, 1.45, 0.2, 0.5);
      r.push(new Vector3((n() - 0.5) * 0.2, 1.9 + n() * 0.3, (n() - 0.5) * 0.2));
      break;
    case "boulder":
      i(6, 0, 0.45, 0.2);
      i(6, 0.3, 0.5, 0.2);
      i(4, 0.55, 0.32, 0.3);
      r.push(new Vector3((n() - 0.5) * 0.15, 0.66 + n() * 0.06, (n() - 0.5) * 0.15));
  }
  return r;
}
var yi = new Map();
export function bi(e, t, n) {
  let r = `${e}:${t}:${n}`;
  let i = yi.get(r);
  if (!i) {
    let a = _i[n];
    i = paint(convexHull(vi(e, t)), (e, { normal }) =>
      normal.y > a.topFrom ? a.top : a.alt && hash3(e, t, 3.3) < 0.22 ? a.alt : a.side,
    );
    yi.set(r, i);
  }
  return i;
}
var xi = {
  snowy: 0.45,
  rocky: 0.36,
  range: 0.24,
  outcrop: 0.07,
  cliff: 0.55,
  spacing: 0.55,
  outcropSlope: 0.24,
  shore: 0.09,
  shoreFrom: 0.08,
  shoreTo: 0.26,
  shoreSlope: 0.35,
  verge: 0.28,
};
var Si = (e, t, n) => {
  let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
  return r * r * (3 - r * 2);
};
var Ci = class {
  cells = new Map();
  key = (e, t = 0, n = 0, r = 0) =>
    `${Math.floor(e.x * 20) + t},${Math.floor(e.y * 20) + n},${Math.floor(e.z * 20) + r}`;
  fits(e, t) {
    for (let n = -1; n <= 1; n++) {
      for (let r = -1; r <= 1; r++) {
        for (let i = -1; i <= 1; i++) {
          for (let a of this.cells.get(this.key(e, n, r, i)) ?? []) {
            if (a.dir.distanceTo(e) * Oo.radius < (a.size + t) * xi.spacing) {
              return false;
            }
          }
        }
      }
    }
    return true;
  }
  add(e, t) {
    let n = this.key(e);
    let r = this.cells.get(n) ?? [];
    r.push({
      dir: e,
      size: t,
    });
    this.cells.set(n, r);
  }
};
var wi = new Vector3(1, 0, 0);
var Ti = new Vector3(0, 1, 0);
function Ei(e, t, n, r, i, a) {
  let o = Oo.radius;
  let s = mi(e, Math.max(0.15, t * 0.5));
  let c = e
    .clone()
    .multiplyScalar(1 - i)
    .addScaledVector(s, i)
    .normalize();
  let l = new Quaternion()
    .setFromUnitVectors(Ti, c)
    .multiply(new Quaternion().setFromAxisAngle(Ti, r));
  let u = heightAt(e) - a * t * n;
  return new Matrix4().compose(
    e.clone().multiplyScalar(o + u),
    l,
    new Vector3(t, t * n, t * (0.8 + Math.abs(Math.sin(r * 3)) * 0.2)),
  );
}
function Di() {
  let { dirs, elevation, mountain, weights, flat, cliff } = li();
  let o = Ro.length;
  let s = Ro.findIndex((e) => e.id === "snowy");
  let c = Ro.findIndex((e) => e.id === "rocky");
  let l = Ro.flatMap((e, t) => (e.shape.kind === "level" ? [t] : []));
  let u = new Ci();
  let d = [];
  let f = Oo.radius;
  let p = (e, t, n, r, i, a, o) => {
    if (ic(e) || heightAt(e) < 0.08 || !u.fits(e, i)) {
      return false;
    }
    let s = hash3(o, 2.2, 8.1) * Math.PI * 2;
    let c = 0.3 + hash3(o, 6.6, 1.4) * 0.35;
    let l = t === "spire" ? 0.08 : t === "slab" ? 0.3 : 0.22;
    u.add(e, i);
    d.push({
      kind: t,
      variant: n,
      scheme: r,
      dir: e,
      size: i,
      matrix: Ei(e, i, a, s, c, l),
    });
    return true;
  };
  let m = (e) => {
    let n = -1;
    for (let a = 0; a < elevation.length; a++) {
      if (!(weights[a * o + e] < 0.6) && !(flat[a] > 0)) {
        if (n < 0 || elevation[a] > elevation[n]) {
          n = a;
        }
      }
    }
    return n;
  };
  let h = (t, n, r, i, a, o, s) => {
    if (t < 0) {
      return;
    }
    let c = new Vector3().fromArray(dirs, t * 3);
    let l = new Vector3().crossVectors(c, Math.abs(c.y) < 0.9 ? Ti : wi).normalize();
    let u = new Vector3().crossVectors(c, l);
    p(c.clone(), r, 0, n, o * 1.2, s * 1.15, t);
    for (let e = 0; e < i; e++) {
      let d = (e / i) * Math.PI * 2 + hash3(t, e, 1) * 0.5;
      let m = c
        .clone()
        .addScaledVector(l, (Math.cos(d) * a) / f)
        .addScaledVector(u, (Math.sin(d) * a) / f)
        .normalize();
      p(
        m,
        r,
        (e + 1) % 4,
        n,
        o * (0.75 + hash3(t, e, 2) * 0.3),
        s * (0.7 + hash3(t, e, 3) * 0.35),
        t * 31 + e,
      );
    }
  };
  h(m(s), "snow", "spire", 6, 0.95, 0.78, 1);
  h(m(c), "moss", "chunk", 4, 0.9, 0.75, 1.1);
  let g = new Vector3();
  for (let u = 0; u < elevation.length; u++) {
    let d = elevation[u];
    if (d < 0.15 || flat[u] > 0) {
      continue;
    }
    let m = hash3(u, 1.1, 7.3);
    let h = hash3(u, 4.7, 2.9);
    let _ = hash3(u, 9.2, 5.5);
    g.fromArray(dirs, u * 3);
    let v = g
      .clone()
      .add(
        new Vector3(
          hash3(u, 1, 2) - 0.5,
          hash3(u, 3, 4) - 0.5,
          hash3(u, 5, 6) - 0.5,
        ).multiplyScalar(0.3 / f),
      )
      .normalize();
    let y = Math.floor(hash3(u, 7, 8) * 4);
    let b = weights[u * o + s];
    let ee = weights[u * o + c];
    if (cliff[u] > 0.4 && d < Yo.cliffLip + 0.1 && mountain[u] < 0.35) {
      if (m > xi.cliff) {
        continue;
      }
      p(v, h < 0.3 ? "slab" : "chunk", y, "range", 0.38 + _ * 0.32, 0.9 + _ * 0.3, u);
    } else if (b > 0.4) {
      if (m > xi.snowy * (0.5 + Si(0.8, 2.6, d) * 0.7)) {
        continue;
      }
      let e = h < 0.3 ? "spire" : h < 0.45 ? "slab" : "chunk";
      p(
        v,
        e,
        y,
        "snow",
        (e === "spire" ? 0.42 : 0.4) + _ * 0.4 + Si(1.4, 3, d) * 0.25,
        e === "spire" ? 0.75 + _ * 0.3 : 0.9 + _ * 0.3,
        u,
      );
    } else if (ee > 0.4) {
      if (m > xi.rocky) {
        continue;
      }
      let e = h < 0.45 ? "slab" : "chunk";
      p(v, e, y, "moss", 0.35 + _ * 0.45, e === "slab" ? 1.2 : 0.9 + _ * 0.3, u);
    } else if (mountain[u] > 0.5) {
      if (m > xi.range * mountain[u]) {
        continue;
      }
      let e = h < 0.18 ? "spire" : "chunk";
      p(
        v,
        e,
        y,
        d > Yo.peakSnow - 0.25 ? "rangeSnow" : "range",
        0.35 + _ * 0.45,
        e === "spire" ? 0.6 + _ * 0.3 : 0.85 + _ * 0.3,
        u,
      );
    } else if (d > 0.4 && Math.max(0, ...l.map((e) => weights[u * o + e])) < 0.3) {
      if (m > xi.outcrop || pi(v) < xi.outcropSlope) {
        continue;
      }
      let e = new Vector3().crossVectors(v, Math.abs(v.y) < 0.9 ? Ti : wi).normalize();
      let t = 2 + Math.floor(_ * 2);
      for (let n = 0; n < t; n++) {
        let t = hash3(u, n, 11) * Math.PI * 2;
        let r = n === 0 ? 0 : 0.35 + hash3(u, n, 12) * 0.25;
        let i = v
          .clone()
          .addScaledVector(e.clone().applyAxisAngle(v, t), r / f)
          .normalize();
        let a = (n === 0 ? 0.42 : 0.22) + hash3(u, n, 13) * 0.18;
        p(i, n === 0 && h < 0.4 ? "slab" : "chunk", (y + n) % 4, "outcrop", a, 0.85, u * 7 + n);
      }
    }
  }
  let _ = Ro.findIndex((e) => e.id === "swamp");
  for (let s = 0; s < elevation.length; s++) {
    let c = elevation[s];
    if (
      c < xi.shoreFrom ||
      c > xi.shoreTo ||
      flat[s] > 0 ||
      cliff[s] > 0.3 ||
      mountain[s] > 0.3 ||
      weights[s * o + _] > 0.3 ||
      hash3(s, 12.1, 3.7) > xi.shore
    ) {
      continue;
    }
    g.fromArray(dirs, s * 3);
    let l = g
      .clone()
      .add(
        new Vector3(
          hash3(s, 21, 2) - 0.5,
          hash3(s, 23, 4) - 0.5,
          hash3(s, 25, 6) - 0.5,
        ).multiplyScalar(0.3 / f),
      )
      .normalize();
    if (pi(l) > xi.shoreSlope) {
      continue;
    }
    let u = hash3(s, 14.2, 5.1);
    p(
      l,
      hash3(s, 15.5, 2.2) < 0.6 ? "boulder" : "chunk",
      Math.floor(hash3(s, 17, 8) * 4),
      "beige",
      0.26 + u * 0.24,
      0.7 + u * 0.2,
      s * 3 + 1,
    );
  }
  Js.forEach((e, t) => {
    gi(e.pad, e.frame.forward, f, 0.12, 1.1).forEach((e, n) => {
      let r = t * 131 + n;
      if (!(hash3(r, 4.4, 1.9) > xi.verge)) {
        p(e, "boulder", n % 4, "beige", 0.2 + hash3(r, 5.1, 3.3) * 0.14, 0.75, r + 50000);
      }
    });
  });
  return d;
}
var Oi = null;
export function ki() {
  Oi ??= Di();
  return Oi;
}
export function Ai(e) {
  let t = new Vector3();
  let n = new Quaternion();
  let r = new Vector3();
  return e.map((e) => {
    e.matrix.decompose(t, n, r);
    let i = r.y * (e.kind === "spire" ? 2 : 1);
    let a = new Vector3(0, 1, 0).applyQuaternion(n);
    return {
      centre: t.clone().addScaledVector(a, i / 2),
      radius: Math.max(r.x, r.z, i) * 0.55,
    };
  });
}
export function ji(e) {
  let t = e.map((e) => bi(e.kind, e.variant, e.scheme).clone().applyMatrix4(e.matrix));
  let n = mergeParts(t);
  n.computeBoundingSphere();
  return n;
}
