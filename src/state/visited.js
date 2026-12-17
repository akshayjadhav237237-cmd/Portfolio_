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
