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
import { BufferAttribute, BufferGeometry, DynamicDrawUsage } from "three";
import { Ra } from "./visibility.js";
function fo(e, t) {
  let n = new Uint32Array(t + 1);
  for (let t of e) {
    n[t + 1]++;
  }
  for (let e = 0; e < t; e++) {
    n[e + 1] += n[e];
  }
  let r = n.slice(0, t);
  let i = new Uint32Array(e.length);
  for (let t = 0; t < e.length; t++) {
    i[r[e[t]]++] = t;
  }
  return {
    order: i,
    starts: n,
  };
}
export function po(e, t, n = 1, r) {
  if (e.index) {
    throw Error("chunkFaces needs non-indexed faces");
  }
  let i = e.getAttribute("position");
  let a = i.count / 3;
  let o = new Uint32Array(a);
  for (let e = 0; e < a; e++) {
    let a = 0;
    let s = 0;
    let c = 0;
    for (let t = 0; t < 3; t++) {
      a += i.getX(e * 3 + t);
      s += i.getY(e * 3 + t);
      c += i.getZ(e * 3 + t);
    }
    let l = Math.hypot(a, s, c) || 1;
    o[e] = Ra(t, a / l, s / l, c / l) * n + (r ? r(e) : 0);
  }
  let { order, starts } = fo(o, t.count * n);
  let l = new BufferGeometry();
  for (let [t, n] of Object.entries(e.attributes)) {
    let e = n.itemSize;
    let r = n.array;
    let i = new r.constructor(r.length);
    for (let t = 0; t < a; t++) {
      let n = order[t] * 3 * e;
      i.set(r.subarray(n, n + e * 3), t * 3 * e);
    }
    l.setAttribute(t, new BufferAttribute(i, e, n.normalized));
  }
  l.setIndex(mo(a));
  l.boundingSphere = e.boundingSphere?.clone() ?? null;
  if (!l.boundingSphere) {
    l.computeBoundingSphere();
  }
  return {
    geometry: l,
    starts: starts,
    classes: n,
  };
}
function mo(e) {
  let t = new Uint32Array(e * 3);
  for (let e = 0; e < t.length; e++) {
    t[e] = e;
  }
  let n = new BufferAttribute(t, 1);
  n.setUsage(DynamicDrawUsage);
  return n;
}
export function ho(e) {
  let t = new BufferGeometry();
  for (let [n, r] of Object.entries(e.geometry.attributes)) {
    t.setAttribute(n, r);
  }
  t.setIndex(mo(e.starts[e.starts.length - 1]));
  t.boundingSphere = e.geometry.boundingSphere?.clone() ?? null;
  return t;
}
export function go(e, t, n, r = 1, i) {
  let a = 0;
  for (let o = 0; o < n.length; o++) {
    if (n[o] === 1) {
      for (let n = 0; n < r; n++) {
        if (i && !i(o, n)) {
          continue;
        }
        let s = t[o * r + n + 1] * 3;
        for (let i = t[o * r + n] * 3; i < s; i++) {
          e[a++] = i;
        }
      }
    }
  }
  return a;
}
export function _o(e, t) {
  let n = new Uint16Array(e.length);
  e.forEach((e, r) => {
    let i = e.elements;
    let a = Math.hypot(i[12], i[13], i[14]) || 1;
    n[r] = Ra(t, i[12] / a, i[13] / a, i[14] / a);
  });
  let { order, starts } = fo(n, t.count);
  let a = new Float32Array(e.length * 16);
  order.forEach((t, n) => a.set(e[t].elements, n * 16));
  return {
    matrices: a,
    starts: starts,
    count: e.length,
  };
}
export function vo(e, t, n, r, i = 1) {
  let a = 0;
  let { matrices, starts } = t;
  for (let t = 0; t < n.length; t++) {
    if (n[t] === 1 && starts[t + 1] !== starts[t] && (!r || !!r(t))) {
      if (i <= 1) {
        let n = starts[t] * 16;
        let r = starts[t + 1] * 16;
        e.set(matrices.subarray(n, r), a * 16);
        a += starts[t + 1] - starts[t];
      } else {
        for (let n = starts[t]; n < starts[t + 1]; n += i) {
          e.set(matrices.subarray(n * 16, n * 16 + 16), a * 16);
          a++;
        }
      }
    }
  }
  return a;
}
