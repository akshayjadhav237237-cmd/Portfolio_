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
import { $i } from "../state/debug.js";
export function ea(e, t, n = new Vector3()) {
  let r = e * $i;
  let i = t * $i;
  return n.set(Math.cos(r) * Math.sin(i), Math.sin(r), Math.cos(r) * Math.cos(i));
}
export function ta(e, t) {
  return Math.acos(Math.min(1, Math.max(-1, e.dot(t))));
}
export function na(e, t = new Vector3()) {
  let n = e() * 2 - 1;
  let r = e() * Math.PI * 2;
  let i = Math.sqrt(1 - n * n);
  return t.set(i * Math.cos(r), i * Math.sin(r), n);
}
export function ra(e) {
  let t = Math.abs(e.y) < 0.9 ? new Vector3(0, 1, 0) : new Vector3(1, 0, 0);
  let n = new Vector3().crossVectors(t, e).normalize();
  return [n, new Vector3().crossVectors(e, n)];
}
export function ia(e, t, n) {
  let r = t.x - e.x;
  let i = t.y - e.y;
  let a = t.z - e.z;
  let o = r * r + i * i + a * a;
  let s = o > 0 ? Math.min(1, Math.max(0, -(e.x * r + e.y * i + e.z * a) / o)) : 0;
  let c = e.x + r * s;
  let l = e.y + i * s;
  let u = e.z + a * s;
  return c * c + l * l + u * u > n * n;
}
