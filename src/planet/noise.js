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
import { mulberry32 } from "../three/random.js";
var Vo = new Int8Array([1, -1, 1, -1, 1, -1, 1, -1, 0, 0, 0, 0]);
var Ho = new Int8Array([1, 1, -1, -1, 0, 0, 0, 0, 1, -1, 1, -1]);
var Uo = new Int8Array([0, 0, 0, 0, 1, 1, -1, -1, 1, 1, -1, -1]);
var Wo = 1 / 3;
var Go = 1 / 6;
export function Ko(e) {
  let t = mulberry32(e);
  let n = new Uint8Array(256);
  for (let e = 0; e < 256; e++) {
    n[e] = e;
  }
  for (let e = 255; e > 0; e--) {
    let r = Math.floor(t() * (e + 1));
    let i = n[e];
    n[e] = n[r];
    n[r] = i;
  }
  let r = new Uint8Array(512);
  let i = new Uint8Array(512);
  for (let e = 0; e < 512; e++) {
    r[e] = n[e & 255];
    i[e] = r[e] % 12;
  }
  let a = (e, t, n, r) => {
    let i = 0.6 - t * t - n * n - r * r;
    if (i < 0) {
      return 0;
    } else {
      i *= i;
      return i * i * (Vo[e] * t + Ho[e] * n + Uo[e] * r);
    }
  };
  return (e, t, n) => {
    let o = (e + t + n) * Wo;
    let s = Math.floor(e + o);
    let c = Math.floor(t + o);
    let l = Math.floor(n + o);
    let u = (s + c + l) * Go;
    let d = e - (s - u);
    let f = t - (c - u);
    let p = n - (l - u);
    let m;
    let h;
    let g;
    let _;
    let v;
    let y;
    if (d >= f) {
      if (f >= p) {
        [m, h, g, _, v, y] = [1, 0, 0, 1, 1, 0];
      } else if (d >= p) {
        [m, h, g, _, v, y] = [1, 0, 0, 1, 0, 1];
      } else {
        [m, h, g, _, v, y] = [0, 0, 1, 1, 0, 1];
      }
    } else if (f < p) {
      [m, h, g, _, v, y] = [0, 0, 1, 0, 1, 1];
    } else if (d < p) {
      [m, h, g, _, v, y] = [0, 1, 0, 0, 1, 1];
    } else {
      [m, h, g, _, v, y] = [0, 1, 0, 1, 1, 0];
    }
    let b = s & 255;
    let x = c & 255;
    let S = l & 255;
    let C = i[b + r[x + r[S]]];
    let w = i[b + m + r[x + h + r[S + g]]];
    let T = i[b + _ + r[x + v + r[S + y]]];
    let E = i[b + 1 + r[x + 1 + r[S + 1]]];
    return (
      (a(C, d, f, p) +
        a(w, d - m + Go, f - h + Go, p - g + Go) +
        a(T, d - _ + Go * 2, f - v + Go * 2, p - y + Go * 2) +
        a(E, d - 1 + Go * 3, f - 1 + Go * 3, p - 1 + Go * 3)) *
      32
    );
  };
}
export function qo(e, t, n, r, i, a = 2.3, o = 0.45) {
  let s = 0;
  let c = 1;
  let l = 1;
  let u = 0;
  for (let d = 0; d < i; d++) {
    s += e(t * l, n * l, r * l) * c;
    u += c;
    c *= o;
    l *= a;
  }
  return s / u;
}
