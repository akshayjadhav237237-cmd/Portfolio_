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
import { content } from "./content.js";
var galleryItems = content.gallery;
var GALLERY_STOPS = content.stops.filter((e) => e.building === "galleryHouse").map((e) => e.id);
export var isGalleryStop = (e) => GALLERY_STOPS.includes(e);
export function isGalleryItem(e) {
  return typeof e == "string" && galleryItems.some((t) => t.id === e);
}
export var galleryIndex = (e) => galleryItems.findIndex((t) => t.id === e);
function wrapIndex(e, t, n) {
  if (n <= 0) {
    return -1;
  } else {
    return (((e + t) % n) + n) % n;
  }
}
export function stepGallery(e, t) {
  let n = galleryIndex(e);
  if (n < 0) {
    return e;
  } else {
    return galleryItems[wrapIndex(n, t, galleryItems.length)].id;
  }
}
export function neighbourIndexes(e) {
  let t = galleryIndex(e);
  if (t < 0 || galleryItems.length < 2) {
    return [];
  } else {
    return [
      ...new Set([wrapIndex(t, -1, galleryItems.length), wrapIndex(t, 1, galleryItems.length)]),
    ]
      .filter((e) => e !== t)
      .map((e) => galleryItems[e].id);
  }
}
export var SWIPE = {
  share: 0.18,
  flick: 0.45,
  minFlick: 30,
  tap: 8,
};
export function classifySwipe(e) {
  let t = Math.abs(e.dx);
  let n = Math.abs(e.dy);
  if (Math.max(t, n) < SWIPE.tap) {
    return null;
  }
  let r = Math.max(e.ms, 1);
  if (t >= n) {
    let n = t >= SWIPE.share * e.width;
    let i = t >= SWIPE.minFlick && t / r >= SWIPE.flick;
    if (!n && !i) {
      return null;
    } else if (e.dx < 0) {
      return "next";
    } else {
      return "previous";
    }
  }
  if (e.dy < 0) {
    return null;
  }
  let i = n >= SWIPE.share * e.height;
  let a = n >= SWIPE.minFlick && n / r >= SWIPE.flick;
  if (i || a) {
    return "close";
  } else {
    return null;
  }
}
export function coverCrop(e, t, n, r) {
  let i = Math.max(n / e, r / t);
  let a = n / i;
  let o = r / i;
  return {
    sx: (e - a) / 2,
    sy: (t - o) / 2,
    sw: a,
    sh: o,
  };
}
