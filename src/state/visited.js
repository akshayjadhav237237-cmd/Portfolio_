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
import { content } from "../content/content.js";
var HOME_STOP = "home";
var VISITED_KEY = "tpe.visited";
var STOP_IDS = content.stops.map((e) => e.id);
export function isStopAwake(e, t) {
  return e === "home" || t.includes(e);
}
export function hasLeftHome(e) {
  return e.some((e) => e !== HOME_STOP);
}
export function safeStorage() {
  try {
    if (typeof localStorage === "undefined") {
      return null;
    } else {
      return localStorage;
    }
  } catch {
    return null;
  }
}
export function loadVisited(e = safeStorage()) {
  try {
    let t = e?.getItem(VISITED_KEY);
    let n = t ? JSON.parse(t) : [];
    if (Array.isArray(n)) {
      return [...new Set(n.filter((e) => typeof e == "string" && STOP_IDS.includes(e)))];
    } else {
      return [];
    }
  } catch {
    return [];
  }
}
export function saveVisited(e, t = safeStorage()) {
  try {
    t?.setItem(VISITED_KEY, JSON.stringify(e));
  } catch {}
}
