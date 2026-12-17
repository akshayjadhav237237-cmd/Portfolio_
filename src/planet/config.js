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
export var Oo = {
  radius: 16,
  detail: 36,
  refineMountain: 0.25,
  refineDrop: 0.4,
  refineCoast: 0.05,
  facetJitter: 0.032,
  rockJitter: 0.02,
  seaKeep: 0.3,
};
export var ko = {
  inner: 1,
  outer: 2.6,
  wetFrom: 0.1,
  wetTo: 0.3,
};
var Ao = (e, t, n) => {
  let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
  return r * r * (3 - r * 2);
};
var jo = new Vector3();
var Mo = new Vector3();
var No = 0;
function Po(e, t, n) {
  jo.subVectors(n, t);
  let r = jo.lengthSq();
  No = r > 0 ? Math.min(1, Math.max(0, Mo.subVectors(e, t).dot(jo) / r)) : 0;
  return Mo.copy(t).addScaledVector(jo, No).distanceTo(e);
}
function Fo(e, t) {
  let n = Math.max(t, 0.02);
  let r = Math.ceil(2 / n) + 1;
  let i = (e) => Math.min(r - 1, Math.max(0, Math.floor((e + 1) / n)));
  let a = (e) => (i(e.x) * r + i(e.y)) * r + i(e.z);
  let o = new Int32Array(r * r * r + 1);
  for (let t of e.dirs) {
    o[a(t) + 1]++;
  }
  for (let e = 0; e < r * r * r; e++) {
    o[e + 1] += o[e];
  }
  let s = o.slice(0, -1);
  let c = new Int32Array(e.count);
  e.dirs.forEach((e, t) => (c[s[a(e)]++] = t));
  return {
    n: r,
    cell: i,
    start: o,
    items: c,
  };
}
export function Io(e, t, n) {
  let r = ko.outer / n + (e.spacing / n) * 2;
  let i = Math.cos(r);
  let a = Fo(e, r);
  let o = t.map((e) => e.a.clone().add(e.b).normalize());
  let s = t.map((e) => Math.cos(e.a.angleTo(e.b) / 2 + (e.radius + e.falloff) / n));
  let c = {
    dist: Infinity,
    bed: 0,
  };
  function l(t) {
    let { n: r, cell, start, items } = a;
    let { count, dirs, heights } = e;
    let p = -1;
    let m = i;
    let h = cell(t.x);
    let g = cell(t.y);
    let _ = cell(t.z);
    for (let e = Math.max(0, h - 1); e <= Math.min(r - 1, h + 1); e++) {
      for (let n = Math.max(0, g - 1); n <= Math.min(r - 1, g + 1); n++) {
        for (let i = Math.max(0, _ - 1); i <= Math.min(r - 1, _ + 1); i++) {
          let a = (e * r + n) * r + i;
          for (let e = start[a]; e < start[a + 1]; e++) {
            let n = items[e];
            let r = dirs[n].dot(t);
            if (r > m) {
              m = r;
              p = n;
            }
          }
        }
      }
    }
    c.dist = Infinity;
    if (p < 0) {
      return c;
    }
    for (let e of [(p - 1 + count) % count, (p + 1) % count]) {
      let r = Po(t, dirs[p], dirs[e]) * n;
      if (r < c.dist) {
        c.dist = r;
        c.bed = heights[p] + (heights[e] - heights[p]) * No;
      }
    }
    return c;
  }
  function u(e, r) {
    if (o[r].dot(e) < s[r]) {
      return 0;
    }
    let i = t[r];
    return 1 - Ao(i.radius, i.radius + i.falloff, Po(e, i.a, i.b) * n);
  }
  return {
    apply(
      e,
      n,
      r = {
        height: 0,
        weight: 0,
      },
    ) {
      let i = n;
      let a = 0;
      let { dist, bed } = l(e);
      let c = 1 - Ao(ko.inner, ko.outer, dist);
      if (c > 0) {
        a = c * (n >= bed ? 1 : Ao(ko.wetFrom, ko.wetTo, n));
        i += (bed - i) * a;
      }
      for (let n = 0; n < t.length; n++) {
        let r = u(e, n);
        if (!(r <= 0)) {
          i += (t[n].height - i) * r;
          a = Math.max(a, r);
        }
      }
      r.height = i;
      r.weight = a;
      return r;
    },
    trackDistance: (e) => l(e).dist,
    padWeight: (e) => t.reduce((t, n, r) => Math.max(t, u(e, r)), 0),
  };
}
