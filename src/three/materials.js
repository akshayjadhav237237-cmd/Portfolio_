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
import { createPaletteTexture } from "./geometry.js";
import { createToonMaterial } from "./toonMaterial.js";
export var LS = createPaletteTexture();
export var RS = createToonMaterial({
  palette: LS,
});
export var zS = createToonMaterial({
  palette: LS,
  emissive: 2.6,
});
export var BS = createToonMaterial({
  palette: LS,
  emissive: 1.35,
});
export var VS = createToonMaterial({
  palette: LS,
  sway: {
    height: 2.6,
    amount: 0.24,
  },
});
export var HS = createToonMaterial({
  palette: LS,
  sway: {
    height: 0.85,
    amount: 0.13,
  },
});
export var US = createToonMaterial({
  palette: LS,
  wobble: 0.05,
  opacity: 0.9,
});
export var WS = createToonMaterial({
  palette: LS,
  wobble: 0.012,
  opacity: 0.9,
});
export var GS = createToonMaterial({
  palette: LS,
  fade: true,
});
export var KS = createToonMaterial({
  palette: LS,
  fog: false,
});
export var qS = createToonMaterial({
  palette: LS,
  sway: {
    height: 0.75,
    amount: 0.05,
  },
});
export var JS = createToonMaterial({
  palette: LS,
  sway: {
    height: 0.34,
    amount: 0.07,
  },
  shrink: {
    near: 14,
    far: 19,
  },
});
export var YS = createToonMaterial({
  palette: LS,
  sway: {
    height: 0.85,
    amount: 0.13,
  },
  shrink: {
    near: 19,
    far: 25,
  },
});
export var XS = createToonMaterial({
  palette: LS,
  fade: true,
});
export var ZS = createToonMaterial({
  palette: LS,
  emissive: 3.2,
  fade: true,
});
