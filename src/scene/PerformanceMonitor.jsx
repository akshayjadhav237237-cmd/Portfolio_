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
import { createContext, createElement, useState } from "react";
var v_ = createContext(null);
export function PerformanceMonitor({
  iterations = 10,
  ms = 250,
  threshold = 0.75,
  step = 0.1,
  factor = 0.5,
  flipflops = Infinity,
  bounds = (e) => (e > 100 ? [60, 100] : [40, 60]),
  onIncline,
  onDecline,
  onChange,
  onFallback,
  children,
}) {
  let [stateF, setStateF] = useState(() => ({
    fps: 0,
    index: 0,
    factor: factor,
    flipped: 0,
    refreshrate: 0,
    fallback: false,
    frames: [],
    averages: [],
    subscriptions: new Map(),
    subscribe: (e) => {
      let t = Symbol();
      stateF.subscriptions.set(t, e.current);
      return () => void stateF.subscriptions.delete(t);
    },
  }));
  let m = 0;
  useFrame(() => {
    let { frames, averages } = stateF;
    if (!stateF.fallback && averages.length < iterations) {
      frames.push(performance.now());
      let p = frames[frames.length - 1] - frames[0];
      if (p >= ms) {
        stateF.fps = Math.round((frames.length / p) * 1000 * 1) / 1;
        stateF.refreshrate = Math.max(stateF.refreshrate, stateF.fps);
        averages[stateF.index++ % iterations] = stateF.fps;
        if (averages.length === iterations) {
          let [t, i] = bounds(stateF.refreshrate);
          let p = averages.filter((e) => e >= i);
          let h = averages.filter((e) => e < t);
          if (p.length > iterations * threshold) {
            stateF.factor = Math.min(1, stateF.factor + step);
            stateF.flipped++;
            if (onIncline) {
              onIncline(stateF);
            }
            stateF.subscriptions.forEach((e) => e.onIncline && e.onIncline(stateF));
          }
          if (h.length > iterations * threshold) {
            stateF.factor = Math.max(0, stateF.factor - step);
            stateF.flipped++;
            if (onDecline) {
              onDecline(stateF);
            }
            stateF.subscriptions.forEach((e) => e.onDecline && e.onDecline(stateF));
          }
          if (m !== stateF.factor) {
            m = stateF.factor;
            if (onChange) {
              onChange(stateF);
            }
            stateF.subscriptions.forEach((e) => e.onChange && e.onChange(stateF));
          }
          if (stateF.flipped > flipflops && !stateF.fallback) {
            stateF.fallback = true;
            if (onFallback) {
              onFallback(stateF);
            }
            stateF.subscriptions.forEach((e) => e.onFallback && e.onFallback(stateF));
          }
          stateF.averages = [];
        }
        stateF.frames = [];
      }
    }
  });
  return createElement(
    v_.Provider,
    {
      value: stateF,
    },
    children,
  );
}
