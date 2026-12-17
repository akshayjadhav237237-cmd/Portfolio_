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
import { Canvas } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { lazy, Suspense } from "react";
import { create } from "zustand";
import {
  TIER_SETTINGS,
  createTierState,
  initialTier,
  stepDown,
  stepUp,
  tierDpr,
  tierMsaa,
} from "../quality.js";
import { useLighting } from "../state/lighting.js";
import { skyGradient } from "../theme/palette.js";
export var COARSE_POINTER =
  typeof window !== "undefined" &&
  typeof window.matchMedia == "function" &&
  window.matchMedia("(pointer: coarse)").matches;
export var useQuality = create((e, t) => ({
  ...createTierState(initialTier(COARSE_POINTER)),
  forced: false,
  decline: () => {
    if (!t().forced) {
      e(stepDown(t()));
    }
  },
  incline: () => {
    if (!t().forced) {
      e(stepUp(t()));
    }
  },
  force: (t) =>
    e(
      t
        ? {
            ...createTierState(t),
            forced: true,
          }
        : {
            ...createTierState(initialTier(COARSE_POINTER)),
            forced: false,
          },
    ),
}));
var jS = skyGradient().top;
var DebugPanel = lazy(() => import("../debug/DebugPanel.jsx"));
var DebugCanvasTools = lazy(() =>
  import("../debug/DebugPanel.jsx").then((e) => ({
    default: e.DebugCanvasTools,
  })),
);
var PS = (typeof window !== "undefined" && window.devicePixelRatio) || 1;
function Effects({ dpr }) {
  let t = useLighting((e) => e.bloomIntensity);
  let n = useLighting((e) => e.bloomThreshold);
  let r = useQuality((e) => e.tier);
  if (TIER_SETTINGS[r].bloom) {
    return (
      <EffectComposer multisampling={tierMsaa(r, dpr)}>
        <Bloom
          mipmapBlur={true}
          intensity={t}
          luminanceThreshold={n}
          luminanceSmoothing={0.2}
          radius={0.72}
        />
      </EffectComposer>
    );
  } else {
    return null;
  }
}
export function Stage({ debug, mode: t, frameloop: n, camera: r, children, overlay }) {
  let o = useQuality((e) => tierDpr(e.tier, PS));
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: jS,
      }}
    >
      <Canvas
        flat={true}
        frameloop={n}
        shadows="percentage"
        dpr={o}
        camera={r}
        gl={{
          antialias: COARSE_POINTER,
          stencil: false,
          powerPreference: "high-performance",
        }}
      >
        {children}
        <Effects dpr={o} />
        {debug && (
          <Suspense fallback={null}>
            <DebugCanvasTools mode={t} />
          </Suspense>
        )}
      </Canvas>
      {overlay}
      {debug && (
        <Suspense fallback={null}>
          <DebugPanel mode={t} />
        </Suspense>
      )}
    </div>
  );
}
