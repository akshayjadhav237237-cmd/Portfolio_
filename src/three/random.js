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
import { convexHull } from "./geometry.js";
export function mulberry32(e) {
  let t = e >>> 0;
  return () => {
    t = (t + 1831565813) >>> 0;
    let e = t;
    e = Math.imul(e ^ (e >>> 15), e | 1);
    e ^= e + Math.imul(e ^ (e >>> 7), e | 61);
    return ((e ^ (e >>> 14)) >>> 0) / 4294967296;
  };
}
export function hash3(e, t, n) {
  let r = Math.sin(e * 127.1 + t * 311.7 + n * 74.7) * 43758.5453;
  return r - Math.floor(r);
}
export function tb(e, t, n = 16) {
  let r = mulberry32(e);
  let i = [];
  for (let e = 0; e < n; e++) {
    let e = r() * 2 - 1;
    let n = r() * Math.PI * 2;
    let a = Math.sqrt(1 - e * e);
    let o = 0.8 + r() * 0.2;
    i.push(new Vector3(a * Math.cos(n) * t[0] * o, e * t[1] * o, a * Math.sin(n) * t[2] * o));
  }
  return convexHull(i);
}
export function nb(e, t, n = 1) {
  let r = e.getAttribute("position");
  for (let e = 0; e < r.count; e++) {
    let i = +r.getX(e).toFixed(4);
    let a = +r.getY(e).toFixed(4);
    let o = +r.getZ(e).toFixed(4);
    r.setXYZ(
      e,
      i + (hash3(i, a, o) - 0.5) * t,
      a + (hash3(a, o, i) - 0.5) * t * n,
      o + (hash3(o, i, a) - 0.5) * t,
    );
  }
  return e;
}
