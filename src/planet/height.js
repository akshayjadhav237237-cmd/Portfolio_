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
import { ta } from "../math/sphere.js";
import { Bo, Lo, Ro } from "./biomes.js";
import { Ko, qo } from "./noise.js";
var Jo = {
  seed: 7,
  frequency: 1.35,
  relief: 1.7,
  bias: 0.3,
  warp: {
    frequency: 2.1,
    amount: 0.07,
  },
  ponds: {
    from: 0.2,
    to: 0.5,
    floor: 0.24,
  },
  hills: {
    frequency: 4.4,
    height: 0.34,
  },
  ranges: {
    from: 0.9,
    to: 1.5,
    lift: 0.45,
    ridges: 1,
    terraces: 0,
  },
  ridgeFrequency: 2.6,
  terrace: {
    step: 0.6,
    riser: 0.42,
    wander: 0.35,
  },
  cliffs: {
    frequency: 2.3,
    threshold: 0.35,
    lift: 0.55,
    width: 0.22,
  },
};
export var Yo = {
  deep: -0.8,
  shallow: -0.28,
  shore: 0.16,
  high: 2,
  steep: 0.84,
  cliffTop: 0.9,
  cliffLip: 0.44,
  cliffSoil: 0.24,
  snow: 2.3,
  peakSnow: 2.55,
  snowSteep: 0.6,
  snowyLedge: 1,
  strata: Jo.terrace.step,
};
var Xo = Ko(Jo.seed);
var Zo = Ko(Jo.seed + 1);
var Qo = Ko(Jo.seed + 2);
var $o = Ko(Jo.seed + 3);
var es = Ko(Jo.seed + 4);
var ts = Ko(Jo.seed + 5);
var ns = Ko(Jo.seed + 6);
var rs = (e, t, n) => {
  let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
  return r * r * (3 - r * 2);
};
var is = (e) => (1 - Math.abs(e)) ** 2;
function as(e, t, n) {
  let r = Jo.ridgeFrequency;
  let i = r * 2.3;
  return is($o(e * r, t * r, n * r)) * 0.78 + is($o(e * i + 5.2, t * i, n * i)) * 0.22;
}
function os(e, t, n, r) {
  let { step, riser, wander } = Jo.terrace;
  let s = e / step + es(t * 2.7, n * 2.7, r * 2.7) * wander;
  let c = Math.floor(s);
  return e + (c + rs(1 - riser, 1, s - c) - s) * step;
}
function ss(e, t = []) {
  let n = Zo(e.x * 3.1, e.y * 3.1, e.z * 3.1) * 0.09;
  for (let r = 0; r < Ro.length; r++) {
    t[r] = Bo(Ro[r], e, n);
  }
  return t;
}
export function cs(e, t = 0.5) {
  let n = -1;
  let r = 0;
  for (let t = 0; t < Ro.length; t++) {
    if (e[t] > r) {
      r = e[t];
      n = t;
    }
  }
  let i = Ro[n];
  if (i && r + (t - 0.5) * 0.12 > 0.5) {
    return {
      id: i.id,
      cells: i.cells,
    };
  } else {
    return {
      id: "meadow",
      cells: Lo,
    };
  }
}
export var ls = () => ({
  elevation: 0,
  mountain: 0,
  terraces: 0,
  weights: [],
  cliff: 0,
  flat: 0,
});
export function terrainAt(e, t = ls()) {
  let n = Jo;
  let r = n.warp.frequency;
  let i = n.warp.amount;
  let a = e.x + ts(e.x * r + 1.7, e.y * r, e.z * r) * i;
  let o = e.y + ts(e.x * r, e.y * r + 5.3, e.z * r) * i;
  let s = e.z + ts(e.x * r, e.y * r, e.z * r + 9.1) * i;
  let c = n.frequency;
  let l = Xo(a * c, o * c, s * c);
  let u = ((l + Xo(a * c * 2.3, o * c * 2.3, s * c * 2.3) * 0.45) / 1.45) * n.relief;
  let d = u + n.bias;
  let f = rs(n.ponds.from, n.ponds.to, (l / 1.45) * n.relief + n.bias);
  if (f > 0 && d < n.ponds.floor) {
    d += (n.ponds.floor - d) * f;
  }
  let p = d;
  let m = rs(0.05, 0.6, d);
  if (m > 0) {
    let e = n.hills.frequency;
    p += qo(Qo, a * e, o * e, s * e, 2) * n.hills.height * m;
  }
  let h = ss(e, t.weights);
  let g = rs(n.ranges.from, n.ranges.to, d);
  let _ = n.ranges.lift * g;
  let v = n.ranges.ridges * g;
  let y = n.ranges.terraces * g;
  let b = 0;
  for (let t = 0; t < Ro.length; t++) {
    let n = h[t];
    let { shape, centre, radius, edge } = Ro[t];
    if (n <= 0) {
      continue;
    }
    if (shape.kind === "level") {
      b = Math.max(b, n);
      continue;
    }
    g = Math.max(g, n);
    let s = Math.max(0, 1 - ta(e, centre) / (radius + edge)) ** 1.3;
    _ += shape.lift * (n + (s - n) * shape.peak);
    v = Math.max(v, shape.ridges * n);
    y = Math.max(y, shape.terraces * n);
  }
  if (g > 0) {
    p += _ + as(a, o, s) * v;
  }
  y *= rs(0.15, 0.6, p);
  if (y > 0) {
    p += (os(p, a, o, s) - p) * y;
  }
  if (b > 0) {
    for (let e = 0; e < Ro.length; e++) {
      let { shape } = Ro[e];
      if (shape.kind === "level" && h[e] > 0) {
        p += (shape.to + u * shape.keep - p) * h[e];
      }
    }
  }
  let x = n.cliffs;
  let S = 0;
  if (p > 0 && b < 1) {
    let e = es(a * x.frequency + 9, o * x.frequency, s * x.frequency);
    S = rs(x.threshold - 0.1, x.threshold + 0.1, e) * (1 - b);
    p += S * x.lift * rs(0, x.width, p);
  }
  t.elevation = p;
  t.mountain = g;
  t.terraces = y;
  t.cliff = S;
  t.flat = 0;
  return t;
}
export function ds(e) {
  let t = 2.2;
  return qo(ns, e.x * t + 3.1, e.y * t, e.z * t, 2) * 1.6;
}
export function fs(e) {
  return es(e.x * 5.1 + 2, e.y * 5.1, e.z * 5.1);
}
export function ps(e) {
  return Zo(e.x * 4.6 + 11, e.y * 4.6, e.z * 4.6);
}
export function ms(e, t) {
  return Math.floor((t + es(e.x * 3.3, e.y * 3.3 + 4, e.z * 3.3) * 0.12) / Yo.strata);
}
