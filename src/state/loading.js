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
import { create } from "zustand";
var LOAD_WEIGHTS = {
  fonts: 5,
  code: 30,
  ground: 20,
  planet: 15,
  sea: 4,
  rocks: 8,
  track: 6,
  scenery: 8,
  compile: 12,
};
var LOAD_TOTAL = Object.values(LOAD_WEIGHTS).reduce((e, t) => e + t, 0);
function progressOf(e) {
  let t = 0;
  for (let n of new Set(e)) {
    t += LOAD_WEIGHTS[n];
  }
  return Math.min(1, t / LOAD_TOTAL);
}
var LOAD_STEPS = Object.keys(LOAD_WEIGHTS);
export var useLoading = create((e, t) => ({
  done: [],
  progress: 0,
  ready: false,
  mark: (n) => {
    if (t().done.includes(n)) {
      return;
    }
    let r = [...t().done, n];
    e({
      done: r,
      progress: progressOf(r),
      ready: LOAD_STEPS.every((e) => r.includes(e)),
    });
  },
  reset: (n) => {
    let r = t().done.filter((e) => e !== n);
    e({
      done: r,
      progress: progressOf(r),
      ready: false,
    });
  },
}));
export var markLoaded = (e) => useLoading.getState().mark(e);
export var nextFrame = () =>
  new Promise((e) => {
    let t = false;
    let n = () => {
      if (!t) {
        t = true;
        e();
      }
    };
    setTimeout(n, 100);
    if (typeof requestAnimationFrame !== "undefined") {
      requestAnimationFrame(() => setTimeout(n, 0));
    }
  });
