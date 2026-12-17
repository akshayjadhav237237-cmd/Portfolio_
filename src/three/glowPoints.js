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
import { Vector3, Vector4 } from "three";
import { Tb } from "./toonMaterial.js";
export var QS = 1.8;
var $S = new Set();
var eC = new Vector3();
var tC = false;
var nC = Array.from(
  {
    length: 8,
  },
  () => new Vector4(),
);
function rC(e, t, n = 8) {
  let r = [...e].filter((e) => e.level > 0.01 && e.point.w > 0);
  let i = r.filter((e) => e.pinned);
  let a = r.filter((e) => !e.pinned);
  if (t) {
    let e = (e) =>
      ((e.point.x - t.x) ** 2 + (e.point.y - t.y) ** 2 + (e.point.z - t.z) ** 2) *
      (e.rank ?? 1) ** 2;
    a.sort((t, n) => e(t) - e(n));
  }
  return [...i, ...a].slice(0, n);
}
function iC() {
  let e = rC($S, tC ? eC : null);
  e.forEach((e, t) => nC[t].copy(e.point).setW(e.point.w * Math.min(1, e.level)));
  Tb(nC.slice(0, e.length));
}
export function aC() {
  iC();
}
export function oC(e) {
  eC.copy(e);
  tC = true;
  iC();
}
export function addGlowPoint(e, t = {}) {
  return cC({
    point: e,
    level: t.level ?? 1,
    pinned: t.pinned ?? false,
    rank: t.rank,
  });
}
export function cC(e) {
  $S.add(e);
  iC();
  return () => {
    $S.delete(e);
    iC();
  };
}
