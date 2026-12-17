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
import { motion } from "../content/motion.js";
export var AWAKE = {
  scale: 1,
  colour: 1,
  lights: 1,
  smoke: true,
  story: true,
  figures: 1,
};
export var ASLEEP = {
  scale: 1,
  colour: 0,
  lights: 0,
  smoke: false,
  story: false,
  figures: 0,
};
var clamp01 = (e) => Math.min(1, Math.max(0, e));
var smoothstep = (e) => {
  let t = clamp01(e);
  return t * t * (3 - t * 2);
};
var easeOutBack = (e, t = 2.2) => {
  let n = clamp01(e) - 1;
  return 1 + (t + 1) * n * n * n + t * n * n;
};
var LIGHT_FLICKER = [0.75, 0, 0.9, 0.15, 1, 0.45, 1];
export function wakeAt(e, t = false) {
  let n = motion.wake;
  if (e < 0) {
    return {
      ...ASLEEP,
    };
  }
  if (t) {
    let t = clamp01(e / n.reducedFade);
    return {
      scale: 1,
      colour: t,
      lights: t,
      smoke: false,
      story: true,
      figures: 1,
    };
  }
  if (e >= n.total) {
    return {
      ...AWAKE,
    };
  }
  let i = clamp01((e - n.pop.start) / n.pop.duration);
  let a = (e - n.lights.start) / n.lights.duration;
  return {
    scale: 1 + (n.pop.peak - 1) * Math.sin(Math.PI * i),
    colour: smoothstep((e - n.colour.start) / n.colour.duration),
    lights: a <= 0 ? 0 : a >= 1 ? 1 : LIGHT_FLICKER[Math.floor(a * LIGHT_FLICKER.length)],
    smoke: e >= n.smoke,
    story: e >= n.story,
    figures: e < n.figures.start ? 0 : easeOutBack((e - n.figures.start) / n.figures.duration),
  };
}
export function sleepAt(e, t = false) {
  let n = t ? 1 : clamp01(e / motion.wake.sleep);
  return {
    ...ASLEEP,
    colour: 1 - smoothstep(n),
  };
}
