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
export var SWATCHES = [
  "meadow",
  "moss",
  "leaf",
  "pine",
  "wood",
  "wood-dark",
  "cream",
  "sand",
  "soil",
  "stone",
  "iron",
  "brass",
  "roof",
  "teal",
  "deep",
  "snow",
  "petal",
  "sunflower",
  "lantern",
  "shadow-tint",
  "sky-indigo",
  "sky-plum",
  "dusk-magenta",
];
export var SHADES = ["light", "base", "dark"];
export var MOODS = ["evening", "night"];
export var BASE_COLOURS = {
  meadow: "#9CC45A",
  moss: "#6A9A3E",
  leaf: "#4F8F3A",
  pine: "#2E6B50",
  wood: "#C47B45",
  "wood-dark": "#7A4A2E",
  cream: "#F1DDB5",
  sand: "#EBCB8B",
  soil: "#8C5A3B",
  stone: "#A99D92",
  iron: "#3F3D56",
  brass: "#E3B04B",
  roof: "#D2563E",
  teal: "#3FA39C",
  deep: "#23606E",
  snow: "#EEF1F5",
  petal: "#EE8AA8",
  sunflower: "#F4CF57",
  lantern: "#FFB347",
  "shadow-tint": "#4B3F72",
  "sky-indigo": "#1C1A3D",
  "sky-plum": "#4A2547",
  "dusk-magenta": "#C2577A",
};
export var LIGHT_COLOURS = {
  sun: "#FFD8A8",
  hemiSky: "#8E9BD6",
  hemiGround: "#C99A6B",
};
var pr = {
  lightMix: 0.22,
  lightTarget: "#FFFAF0",
  darkMix: 0.32,
  darkMaxBrightness: 0.8,
  nightMix: 0.55,
};
var mr = ["lantern"];
export var hr = SWATCHES.length;
export var gr = MOODS.length * SHADES.length;
export var _r = SHADES.length / gr;
function vr(e) {
  let t = /^#?([0-9a-f]{6})$/i.exec(e.trim());
  if (!t || !t[1]) {
    throw Error(`Bad hex colour: ${e}`);
  }
  let n = parseInt(t[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
export function yr([e, t, n]) {
  return (
    "#" +
    [e, t, n]
      .map((e) => Math.round(e).toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}
var br = (e) => e[0] + e[1] + e[2];
function xr(e, t, n) {
  return [e[0] + (t[0] - e[0]) * n, e[1] + (t[1] - e[1]) * n, e[2] + (t[2] - e[2]) * n];
}
export function swatch(e, t, n, r = {}) {
  let i = (e) => r[e] ?? BASE_COLOURS[e];
  let a = vr(i(e));
  let o = a;
  if (t === "light") {
    o = xr(a, vr(pr.lightTarget), pr.lightMix);
  }
  if (t === "dark") {
    o = xr(a, vr(i("shadow-tint")), pr.darkMix);
    let e = Math.min(1, (pr.darkMaxBrightness * br(a)) / Math.max(br(o), 1));
    o = [o[0] * e, o[1] * e, o[2] * e];
  }
  if (n === "night" && !mr.includes(e)) {
    o = xr(o, vr(i("sky-indigo")), pr.nightMix);
  }
  return [Math.round(o[0]), Math.round(o[1]), Math.round(o[2])];
}
export function skyGradient(e = {}) {
  return {
    top: yr(swatch("sky-indigo", "dark", "evening", e)),
    bottom: yr(swatch("sky-plum", "dark", "night", e)),
    horizon: yr(swatch("dusk-magenta", "dark", "evening", e)),
  };
}
function paletteVars() {
  let e = {};
  for (let t of SWATCHES) {
    for (let n of SHADES) {
      let r = swatch(t, n, "evening");
      let i = n === "base" ? `--${t}` : `--${t}-${n}`;
      e[i] = yr(r);
      if (n !== "light") {
        e[`${i}-rgb`] = r.join(" ");
      }
    }
  }
  return e;
}
export function applyPalette(e = document.documentElement) {
  for (let [t, n] of Object.entries(paletteVars())) {
    e.style.setProperty(t, n);
  }
}
