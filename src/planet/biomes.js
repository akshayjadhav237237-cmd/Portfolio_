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
import { ea, ta } from "../math/sphere.js";
export var Lo = {
  main: ["meadow", "base"],
  accent: ["moss", "base"],
  shore: ["sand", "base"],
  high: ["stone", "base"],
};
export var Ro = [
  {
    id: "campus",
    centre: ea(-76.3, 147.8),
    radius: 0.24,
    edge: 0.08,
    shape: {
      kind: "level",
      to: 0.42,
      keep: 0.25,
    },
    cells: {
      main: ["meadow", "light"],
      accent: ["meadow", "base"],
      shore: ["sand", "light"],
      high: ["stone", "light"],
    },
  },
  {
    id: "swamp",
    centre: ea(-40.1, -140.2),
    radius: 0.36,
    edge: 0.1,
    shape: {
      kind: "level",
      to: 0,
      keep: 0.18,
    },
    cells: {
      main: ["moss", "base"],
      accent: ["moss", "dark"],
      shore: ["moss", "dark"],
      high: ["moss", "base"],
    },
  },
  {
    id: "rocky",
    centre: ea(23, -86.6),
    radius: 0.27,
    edge: 0.12,
    shape: {
      kind: "mountain",
      lift: 1.8,
      ridges: 0.5,
      terraces: 1,
      peak: 0.5,
    },
    cells: {
      main: ["stone", "light"],
      accent: ["moss", "base"],
      shore: ["sand", "base"],
      high: ["stone", "light"],
    },
  },
  {
    id: "snowy",
    centre: ea(41.8, -108.9),
    radius: 0.2,
    edge: 0.16,
    shape: {
      kind: "mountain",
      lift: 1.7,
      ridges: 0.9,
      terraces: 0.4,
      peak: 1,
    },
    cells: {
      main: ["stone", "light"],
      accent: ["moss", "base"],
      shore: ["sand", "base"],
      high: ["snow", "base"],
    },
  },
  {
    id: "sand",
    centre: ea(15.9, 170),
    radius: 0.26,
    edge: 0.09,
    shape: {
      kind: "level",
      to: 0.14,
      keep: 0.35,
    },
    cells: {
      main: ["sand", "base"],
      accent: ["sand", "light"],
      shore: ["sand", "light"],
      high: ["stone", "light"],
    },
  },
];
var zo = (e, t, n) => {
  let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
  return r * r * (3 - r * 2);
};
export function Bo(e, t, n = 0) {
  let r = ta(t, e.centre) + n;
  return 1 - zo(e.radius - e.edge, e.radius + e.edge, r);
}
