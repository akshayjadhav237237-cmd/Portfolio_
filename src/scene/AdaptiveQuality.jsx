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
import { useFrame } from "@react-three/fiber";
import { useEffect, useState } from "react";
import { TIER_SETTINGS, dprRange } from "../quality.js";
import { PerformanceMonitor } from "./PerformanceMonitor.jsx";
import { COARSE_POINTER, useQuality } from "./Stage.jsx";
import { qa } from "./visibility.js";
import { useLoading } from "../state/loading.js";
import { tickWind } from "../three/wind.js";
var D_ = 2000;
var O_ = (e) => dprRange(COARSE_POINTER, e);
export function AdaptiveQuality({ enabled }) {
  let t = useQuality((e) => e.tier);
  let n = useQuality((e) => e.forced);
  let r = useQuality((e) => e.settled);
  let i = useLoading((e) => e.ready);
  let [stateA, setStateA] = useState(false);
  useEffect(() => {
    if (!i) {
      return;
    }
    let e = window.setTimeout(() => setStateA(true), D_);
    return () => window.clearTimeout(e);
  }, [i]);
  useEffect(() => {
    let e = document.documentElement;
    e.dataset.quality = t;
    qa.shadows = TIER_SETTINGS[t].shadowMap > 0;
    return () => {
      delete e.dataset.quality;
      qa.shadows = true;
    };
  }, [t]);
  if (!enabled || n || r || !stateA) {
    return null;
  }
  let { decline, incline } = useQuality.getState();
  return <PerformanceMonitor bounds={O_} onDecline={decline} onIncline={incline} />;
}
export function WindClock({ animate }) {
  useFrame((t, n) => {
    if (animate) {
      tickWind(Math.min(n, 0.1));
    }
  });
  return null;
}
