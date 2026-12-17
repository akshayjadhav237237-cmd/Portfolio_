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
import { useSyncExternalStore } from "react";
import { content } from "../content/content.js";
import { isGalleryItem, isGalleryStop } from "../content/galleryNav.js";
import { isTier } from "../quality.js";
var PLANET_ROUTE = "planet";
var STOP_ORDER = content.stops.map((e) => e.id);
function isChildOf(e, t) {
  if (isGalleryStop(e)) {
    return isGalleryItem(t);
  } else {
    return content.stops.find((t) => t.id === e)?.childIds?.includes(t) ?? false;
  }
}
function splitHash(e) {
  let t = e
    .replace(/^#/, "")
    .split("&")
    .map((e) => e.trim())
    .filter(Boolean);
  let n = (e) => {
    let t = e.toLowerCase();
    return (
      t === "debug" ||
      t === "dock" ||
      t === "awake" ||
      t === "cab" ||
      t === "nowebgl" ||
      t.startsWith("view=") ||
      t.startsWith("frame=") ||
      t.startsWith("tier=")
    );
  };
  let r = t.findIndex((e) => !n(e));
  return {
    path: r >= 0 ? t[r] : "",
    flags: t.filter((e, t) => t !== r),
  };
}
function safeDecode(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}
export function parseHash(e) {
  let { path, flags } = splitHash(e);
  let r = flags.map((e) => e.toLowerCase());
  let i = r.includes("debug");
  let [a = "", o] = path
    .toLowerCase()
    .split("/")
    .map((e) => safeDecode(e.trim()))
    .filter(Boolean);
  let s = {
    route: PLANET_ROUTE,
    debug: i,
  };
  if (r.includes("nowebgl")) {
    s.noWebGL = true;
  }
  if (a === "lookdev") {
    s.route = "lookdev";
  } else if (a === "text") {
    s.route = "text";
    if (o && STOP_ORDER.includes(o)) {
      s.section = o;
    }
  } else if (a === "debug" || a === "planet") {
    if (a === "debug") {
      s.debug = true;
    }
  } else if (STOP_ORDER.includes(a)) {
    s.stop = a;
    if (o && isChildOf(s.stop, o)) {
      s.item = o;
    }
  }
  if (!s.debug) {
    return s;
  }
  let c = r.find((e) => e.startsWith("view="))?.slice(5);
  let l = r.find((e) => e.startsWith("frame="))?.slice(6);
  if (c) {
    s.view = c;
  }
  if (l) {
    s.frame = l;
  }
  if (r.includes("dock")) {
    s.dock = true;
  }
  if (r.includes("awake")) {
    s.awake = true;
  }
  if (r.includes("cab")) {
    s.cab = true;
  }
  let u = r.find((e) => e.startsWith("tier="))?.slice(5);
  if (isTier(u)) {
    s.tier = u;
  }
  return s;
}
function buildHash(e, t = "") {
  let { path, flags } = splitHash(t);
  if (path.toLowerCase() === "debug") {
    flags.unshift("debug");
  }
  let i = "";
  if (e.kind === "stop") {
    i = `/${e.stop}${e.item ? `/${encodeURIComponent(e.item)}` : ""}`;
  }
  if (e.kind === "text") {
    i = `/text${e.section ? `/${e.section}` : ""}`;
  }
  let a = [i, ...flags].filter(Boolean);
  if (a.length) {
    return `#${a.join("&")}`;
  } else {
    return "";
  }
}
export function replaceHash(e, t) {
  let n = buildHash(e, window.location.hash);
  if (n === window.location.hash || (n === "" && window.location.hash === "")) {
    return;
  }
  let r = `${window.location.pathname}${window.location.search}${n}`;
  if (t === "push") {
    window.history.pushState(null, "", r);
  } else {
    window.history.replaceState(null, "", r);
  }
}
export function pushHash(e) {
  let t = buildHash(e, window.location.hash);
  if (t === "") {
    window.history.pushState(null, "", `${window.location.pathname}${window.location.search}`);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  } else {
    window.location.hash = t;
  }
}
function subscribeHash(e) {
  window.addEventListener("hashchange", e);
  window.addEventListener("popstate", e);
  return () => {
    window.removeEventListener("hashchange", e);
    window.removeEventListener("popstate", e);
  };
}
function useHash() {
  return useSyncExternalStore(subscribeHash, () => window.location.hash);
}
export function useRoute() {
  return parseHash(useHash());
}
