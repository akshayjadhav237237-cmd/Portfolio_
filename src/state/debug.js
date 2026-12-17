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
export var useDebugFlags = create((e) => ({
  route: true,
  frames: true,
  hitBoxes: true,
  stops: true,
  set: (t) => e(t),
}));
export var Xi = {
  s: 0,
  v: 0,
};
export var Zi = {
  overrides: {},
  version: 0,
  dockPreview: false,
  mode: "free",
};
export var Qi = {
  all: false,
};
export var $i = Math.PI / 180;
