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
import { LIGHT_COLOURS, skyGradient } from "../theme/palette.js";
var SKY = skyGradient();
export var useLighting = create((e) => ({
  sunColor: LIGHT_COLOURS.sun,
  sunIntensity: 2.6,
  sunAzimuthDeg: 40,
  sunElevationDeg: 26,
  planetSunAzDeg: 50,
  planetSunElDeg: 28,
  hemiSky: LIGHT_COLOURS.hemiSky,
  hemiGround: LIGHT_COLOURS.hemiGround,
  hemiIntensity: 1.6,
  skyTop: SKY.top,
  skyBottom: SKY.bottom,
  skyHorizon: SKY.horizon,
  bloomIntensity: 1.1,
  bloomThreshold: 1,
  stats: {
    triangles: 0,
    calls: 0,
    fps: 0,
  },
  set: (t) => e(t),
}));
