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
export var Fa = {
  homeStation: [2.7, 2.85, 1.9],
  cottage: [2.6, 2.7, 2.2],
  campusHall: [2.6, 2.05, 2],
  relayStation: [2, 2.5, 1.8],
  vault: [2, 2, 1.8],
  officeTower: [1.6, 4.1, 1.8],
  workshop: [2.1, 1.35, 1.95],
  waterTower: [2.3, 1.6, 1.55],
  observatory: [2.9, 1.85, 2.6],
  trophyHall: [3.22, 1.5, 1.75],
  galleryHouse: [2.15, 1.45, 1.85],
  postOffice: [2.6, 1.7, 1.9],
};
export function Ia(e) {
  let [t, n, r] = Fa[e];
  let i = [t + 1, n + 1, r + 1.2];
  return {
    size: i,
    centreY: i[1] / 2 - 0.2,
  };
}
var La = new Vector3();
var Ra = new Vector3();
var za = new Vector3();
function Ba(e, t, n) {
  za.copy(n).sub(t);
  let r = Math.min(1, Math.max(0, La.copy(e).sub(t).dot(za) / Math.max(za.lengthSq(), 1e-9)));
  return {
    distance: La.copy(t).addScaledVector(za, r).distanceTo(e),
    t: r,
  };
}
function Va(e, t, n, r) {
  let i = 0;
  if (n.heightAt) {
    for (let a = 0; a <= 16; a++) {
      let o = (a / 16) * r.reach;
      La.lerpVectors(e, t, o);
      let s =
        n.radius +
        Math.max(n.heightAt(Ra.copy(La).normalize()), 0) +
        (a === 0 ? r.eye : r.sight) -
        La.length();
      if (s > 0) {
        i = Math.max(i, s / (1 - o));
      }
    }
  }
  let a = e.distanceTo(t);
  for (let o of n.obstacles ?? []) {
    if (o.centre.distanceTo(e) > a + o.radius) {
      continue;
    }
    let { distance, t: s } = Ba(o.centre, e, t);
    if (s > r.reach) {
      continue;
    }
    let c = o.radius + r.sight - distance;
    if (c > 0) {
      i = Math.max(i, c / (1 - s));
    }
  }
  return i;
}
export function Ha(e, t, n, r, i = 8) {
  for (let a = 0; a < i; a++) {
    let i = Va(e, t, n, r);
    if (i <= 0.0001) {
      break;
    }
    e.setLength(e.length() + i + 0.02);
  }
  return e;
}
