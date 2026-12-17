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
import { Stats } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { button, folder, monitor, useControls } from "leva";
import { useEffect, useMemo, useRef } from "react";
import { Fragment } from "react/jsx-runtime";
import { BufferAttribute, BufferGeometry, LineBasicMaterial, LineLoop, LineSegments } from "three";
import { useShallow } from "zustand/react/shallow";
import { Q, oo, so } from "../camera/framing.js";
import { content } from "../content/content.js";
import { useLanterns } from "../lanterns/lanterns.js";
import { Js, ROUTE, qs } from "../planet/world.js";
import { TIERS } from "../quality.js";
import { parseHash } from "../routing/hash.js";
import { useQuality } from "../scene/Stage.jsx";
import { Qi, Xi, Zi, useDebugFlags } from "../state/debug.js";
import { useJourney } from "../state/journey.js";
import { useLighting } from "../state/lighting.js";
import { BASE_COLOURS, SWATCHES, skyGradient } from "../theme/palette.js";
import { Uy, swatchColour } from "../three/geometry.js";
import { LS } from "../three/materials.js";
import { Cb, bb, toonUniforms } from "../three/toonMaterial.js";
import { ob, setWind } from "../three/wind.js";
import { fc, oc, pc, sc } from "../train/physics.js";
import { getRuntime, hl } from "../train/runtime.js";
var _g = content.stops.map((e) => e.id);
function vg(e) {
  let t = content.stops.find((t) => t.id === e);
  return {
    distance: window.innerWidth < window.innerHeight ? Q.portraitDistance : Q.distance,
    height: Q.height,
    yawDeg: Q.yawDeg,
    ...t?.framing,
    ...Zi.overrides[e],
  };
}
function yg() {
  let e = getRuntime().trips.last;
  if (!e) {
    return "—";
  }
  let t = e.duration === null ? "under way" : `${e.duration.toFixed(2)} s`;
  return `${e.kind} · ${e.distance.toFixed(1)} u · ${t}`;
}
function CameraPanel() {
  let e = useJourney.getState().currentStop;
  let [t, n] = useControls("Camera", () => ({
    mode: monitor(() => Zi.mode, {
      interval: 200,
    }),
    "last trip": monitor(yg, {
      interval: 200,
    }),
    stop: {
      value: e,
      options: _g,
      label: "framing of",
    },
    distance: {
      value: vg(e).distance,
      min: 4,
      max: 14,
      step: 0.1,
    },
    height: {
      value: vg(e).height,
      min: 0.6,
      max: 8,
      step: 0.1,
    },
    yawDeg: {
      value: vg(e).yawDeg,
      min: -90,
      max: 90,
      step: 1,
      label: "yaw (°)",
    },
    "go to shot": button((e) => {
      window.location.hash = `#debug&frame=${e("Camera.stop")}`;
    }),
    "log for content.ts": button((e) => {
      let t = {
        distance: e("Camera.distance"),
        height: e("Camera.height"),
        yawDeg: e("Camera.yawDeg"),
      };
      console.info(
        `[camera] ${e("Camera.stop")}: framing: { distance: ${t.distance}, height: ${t.height}, yawDeg: ${t.yawDeg} },`,
      );
    }),
    dock: {
      value: Zi.dockPreview,
      label: "card dock preview",
    },
    forceTunnel: {
      value: getRuntime().trips.forceTunnel,
      label: "force tunnel (> 1 stop)",
    },
    "Driver's cab": folder(
      {
        cabHeight: {
          value: so.height,
          min: 1.1,
          max: 2.2,
          step: 0.01,
          label: "eye height",
        },
        cabLeft: {
          value: so.left,
          min: -0.4,
          max: 0.4,
          step: 0.01,
          label: "eye left",
        },
        cabBack: {
          value: so.back,
          min: 0,
          max: 1,
          step: 0.01,
          label: "eye back",
        },
        cabTilt: {
          value: so.tiltDeg,
          min: -5,
          max: 35,
          step: 0.5,
          label: "tilt down (°)",
        },
        cabFov: {
          value: so.fov,
          min: 45,
          max: 90,
          step: 1,
          label: "fov (°)",
        },
        cabStation: {
          value: so.stationYawDeg,
          min: 15,
          max: 90,
          step: 1,
          label: "station angle (°)",
        },
        fastLoop: {
          value: false,
          label: "fast loop (×4)",
        },
        "enter cab": button(() => useJourney.getState().enterCab()),
        "log cab tuning": button(() =>
          console.info(
            "[camera] cab:",
            {
              ...so,
            },
            "defaults:",
            oo,
          ),
        ),
      },
      {
        collapsed: true,
      },
    ),
  }));
  let {
    stop,
    distance,
    height,
    yawDeg,
    dock,
    forceTunnel,
    cabHeight,
    cabLeft,
    cabBack,
    cabTilt,
    cabFov,
    cabStation,
    fastLoop,
  } = t;
  useEffect(() => {
    Object.assign(so, {
      height: cabHeight,
      left: cabLeft,
      back: cabBack,
      tiltDeg: cabTilt,
      fov: cabFov,
      stationYawDeg: cabStation,
    });
  }, [cabHeight, cabLeft, cabBack, cabTilt, cabFov, cabStation]);
  useEffect(() => {
    let e = fastLoop ? 4 : 1;
    Object.assign(sc, {
      cruise: oc.cruise * e,
      scale: oc.scale * e * e,
      pause: oc.pause / e,
    });
  }, [fastLoop]);
  useEffect(() => {
    let e = vg(stop);
    n({
      distance: e.distance,
      height: e.height,
      yawDeg: e.yawDeg,
    });
  }, [stop, n]);
  useEffect(() => {
    let e = vg(stop);
    if (e.distance !== distance || e.height !== height || e.yawDeg !== yawDeg) {
      Zi.overrides[stop] = {
        distance: distance,
        height: height,
        yawDeg: yawDeg,
      };
      Zi.version++;
    }
  }, [distance, height, yawDeg]);
  useEffect(() => {
    Zi.dockPreview = dock;
  }, [dock]);
  useEffect(() => {
    getRuntime().trips.forceTunnel = forceTunnel;
  }, [forceTunnel]);
  return null;
}
var xg = 0.06;
var Sg = 20;
var Cg = 0.9;
function wg(e) {
  let t = new Float32Array(e.length * 6);
  let n = new Float32Array(e.length * 6);
  e.forEach(([e, r, a], o) => {
    e.toArray(t, o * 6);
    r.toArray(t, o * 6 + 3);
    let s = swatchColour(a, "light");
    s.toArray(n, o * 6);
    s.toArray(n, o * 6 + 3);
  });
  let r = new BufferGeometry();
  r.setAttribute("position", new BufferAttribute(t, 3));
  r.setAttribute("color", new BufferAttribute(n, 3));
  return new LineSegments(
    r,
    new LineBasicMaterial({
      vertexColors: true,
    }),
  );
}
function Tg() {
  let e = (e) => e.clone().addScaledVector(e.clone().normalize(), xg);
  let t = new BufferGeometry().setFromPoints(ROUTE.points.map(e));
  let n = new LineLoop(
    t,
    new LineBasicMaterial({
      color: swatchColour("sunflower", "light"),
    }),
  );
  let r = [];
  for (let t = 0; t < ROUTE.count; t += Sg) {
    let n = qs[t];
    let i = e(n.position);
    r.push([i, i.clone().addScaledVector(n.up, Cg), "meadow"]);
    r.push([i, i.clone().addScaledVector(n.forward, Cg), "teal"]);
    r.push([i, i.clone().addScaledVector(n.right, Cg), "roof"]);
  }
  let a = [];
  for (let t of Js) {
    let n = e(t.frame.position);
    a.push([n, n.clone().addScaledVector(t.frame.up, 3), "petal"]);
    for (let r of t.buildings) {
      a.push([n, e(r.position), "cream"]);
    }
    let r = ROUTE.radius + t.height + xg;
    a.push([t.pad.a.clone().multiplyScalar(r), t.pad.b.clone().multiplyScalar(r), "brass"]);
  }
  return {
    route: n,
    frames: wg(r),
    stops: wg(a),
  };
}
function TrackLines() {
  let e = useDebugFlags(
    useShallow((e) => ({
      route: e.route,
      frames: e.frames,
      stops: e.stops,
    })),
  );
  let t = useMemo(() => Tg(), []);
  useEffect(
    () => () =>
      Object.values(t).forEach((e) => {
        e.geometry.dispose();
        e.material.dispose();
      }),
    [t],
  );
  return (
    <Fragment>
      {e.route && <primitive object={t.route} />}
      {e.frames && <primitive object={t.frames} />}
      {e.stops && <primitive object={t.stops} />}
    </Fragment>
  );
}
function useToonPanel() {
  let e = useControls("Toon bands", {
    bandLow: {
      value: bb.bandLow,
      min: 0,
      max: 1,
      step: 0.01,
      label: "shadow → mid",
    },
    bandHigh: {
      value: bb.bandHigh,
      min: 0,
      max: 1,
      step: 0.01,
      label: "mid → lit",
    },
    shadowMix: {
      value: bb.shadowMix,
      min: 0,
      max: 1,
      step: 0.01,
      label: "shadow tint mix",
    },
    shadowGain: {
      value: bb.shadowGain,
      min: 0,
      max: 1.5,
      step: 0.01,
    },
    midGain: {
      value: bb.midGain,
      min: 0,
      max: 1.5,
      step: 0.01,
    },
    litGain: {
      value: bb.litGain,
      min: 0,
      max: 1.5,
      step: 0.01,
    },
    warmth: {
      value: bb.warmth,
      min: 0,
      max: 1,
      step: 0.01,
      label: "lit warmth",
    },
    ambient: {
      value: bb.ambient,
      min: 0,
      max: 2,
      step: 0.01,
      label: "hemi fill",
    },
    rim: {
      value: bb.rim,
      min: 0,
      max: 1,
      step: 0.01,
      label: "rim light",
    },
    glow: {
      value: bb.glow,
      min: 0,
      max: 3,
      step: 0.01,
      label: "lamp light pools",
    },
  });
  useEffect(() => Cb(e), [e]);
}
function useBloomPanel() {
  let e = useLighting.getState();
  let t = useControls("Bloom (emissives only)", {
    bloomIntensity: {
      value: e.bloomIntensity,
      min: 0,
      max: 3,
      step: 0.05,
      label: "intensity",
    },
    bloomThreshold: {
      value: e.bloomThreshold,
      min: 0.5,
      max: 2,
      step: 0.01,
      label: "threshold",
    },
  });
  useEffect(() => useLighting.getState().set(t), [t]);
}
function useQualityPanel() {
  let { tier } = useControls("Quality", {
    tier: {
      value: parseHash(window.location.hash).tier ?? "auto",
      options: ["auto", ...TIERS],
    },
  });
  useEffect(() => useQuality.getState().force(tier === "auto" ? null : tier), [tier]);
}
function useLightsPanel(e) {
  let t = useLighting.getState();
  let n = e === "planet";
  let r = useControls("Lights", {
    sunColor: {
      value: t.sunColor,
      label: "sun colour",
    },
    sunIntensity: {
      value: t.sunIntensity,
      min: 0,
      max: 6,
      step: 0.05,
      label: "sun intensity",
    },
    sunAz: {
      value: n ? t.planetSunAzDeg : t.sunAzimuthDeg,
      min: -180,
      max: 180,
      step: 1,
      label: n ? "sun ↔ (from camera)" : "sun azimuth",
    },
    sunEl: {
      value: n ? t.planetSunElDeg : t.sunElevationDeg,
      min: n ? -60 : 3,
      max: 89,
      step: 1,
      label: n ? "sun ↕ (from camera)" : "sun elevation",
    },
    hemiSky: {
      value: t.hemiSky,
      label: "hemi sky",
    },
    hemiGround: {
      value: t.hemiGround,
      label: "hemi ground",
    },
    hemiIntensity: {
      value: t.hemiIntensity,
      min: 0,
      max: 4,
      step: 0.05,
      label: "hemi intensity",
    },
  });
  useEffect(() => {
    let { sunAz, sunEl, ...i } = r;
    useLighting.getState().set(
      n
        ? {
            ...i,
            planetSunAzDeg: sunAz,
            planetSunElDeg: sunEl,
          }
        : {
            ...i,
            sunAzimuthDeg: sunAz,
            sunElevationDeg: sunEl,
          },
    );
  }, [r, n]);
}
function WindPanel() {
  let e = useControls("Wind", {
    strength: {
      value: ob.strength,
      min: 0,
      max: 3,
      step: 0.05,
    },
    azimuthDeg: {
      value: ob.azimuthDeg,
      min: -180,
      max: 180,
      step: 1,
      label: "direction ↔",
    },
    elevationDeg: {
      value: ob.elevationDeg,
      min: -89,
      max: 89,
      step: 1,
      label: "direction ↕",
    },
  });
  useEffect(() => setWind(e), [e]);
  return null;
}
function TrackPanel() {
  let e = useDebugFlags.getState();
  let t = useControls("Track", {
    route: {
      value: e.route,
      label: "route line",
    },
    frames: {
      value: e.frames,
      label: "frame axes",
    },
    hitBoxes: {
      value: e.hitBoxes,
      label: "hit-boxes",
    },
    stops: {
      value: e.stops,
      label: "stop markers",
    },
  });
  useEffect(() => useDebugFlags.getState().set(t), [t]);
  return null;
}
var Ng = 180 / Math.PI;
function TrainPanel() {
  let e = fc;
  let t = useControls("Train", {
    tripTime: {
      value: e.tripTime,
      min: 0.8,
      max: 6,
      step: 0.1,
      label: "trip time (s)",
    },
    accel: {
      value: e.accel,
      min: 2,
      max: 60,
      step: 1,
    },
    brake: {
      value: e.brake,
      min: 2,
      max: 60,
      step: 1,
    },
    jerk: {
      value: e.jerk,
      min: 20,
      max: 600,
      step: 10,
    },
    stiffness: {
      value: e.stiffness,
      min: 20,
      max: 1200,
      step: 10,
      label: "coupling stiffness",
    },
    damping: {
      value: e.damping,
      min: 0,
      max: 60,
      step: 0.5,
      label: "coupling damping",
    },
    stagger: {
      value: e.stagger,
      min: 0,
      max: 0.3,
      step: 0.01,
      label: "stagger (s)",
    },
    leanGain: {
      value: e.leanGain * Ng,
      min: 0,
      max: 2,
      step: 0.01,
      label: "lean (° per u/s²)",
    },
    maxLean: {
      value: e.maxLean * Ng,
      min: 0,
      max: 20,
      step: 0.5,
      label: "max lean (°)",
    },
    bob: {
      value: e.bob,
      min: 0,
      max: 0.06,
      step: 0.002,
    },
    squash: {
      value: e.squash,
      min: 0,
      max: 0.3,
      step: 0.01,
    },
    speed: monitor(() => Xi.v, {
      graph: true,
      interval: 50,
    }),
  });
  useEffect(() => {
    Object.assign(pc, {
      ...t,
      leanGain: t.leanGain / Ng,
      maxLean: t.maxLean / Ng,
    });
  }, [t]);
  return null;
}
function WakePanel() {
  let e = useControls("Wake", {
    all: {
      value: Qi.all,
      label: "all awake",
    },
    "reset journey": button(() => useJourney.getState().resetJourney()),
    "replay wake here": button(() => {
      let e = hl(useJourney.getState().currentStop);
      e.awake = false;
    }),
    "fly mail plane": button(() => useJourney.getState().sendMailPlane()),
    "fill lantern hill": button(() => useLanterns.getState().fillSample(30)),
  });
  useEffect(() => {
    Qi.all = e.all;
  }, [e.all]);
  return null;
}
function usePalettePanel() {
  let { moodRow, ...t } = useControls("Palette", {
    moodRow: {
      value: 0,
      min: 0,
      max: 1,
      step: 0.01,
      label: "evening → night",
    },
    swatches: folder(Object.fromEntries(SWATCHES.map((e) => [e, BASE_COLOURS[e]])), {
      collapsed: true,
    }),
  });
  useEffect(() => {
    toonUniforms.uMoodRow.value = moodRow;
  }, [moodRow]);
  let n = SWATCHES.map((e) => t[e]).join();
  useEffect(() => {
    let e = {};
    for (let n of SWATCHES) {
      let r = t[n];
      if (typeof r == "string" && r.toUpperCase() !== BASE_COLOURS[n]) {
        e[n] = r;
      }
    }
    Uy(LS, e);
    toonUniforms.uShadowTint.value.set(e["shadow-tint"] ?? BASE_COLOURS["shadow-tint"]);
    toonUniforms.uGlowColor.value.set(e.lantern ?? BASE_COLOURS.lantern);
    let n = skyGradient(e);
    useLighting.getState().set({
      skyTop: n.top,
      skyBottom: n.bottom,
      skyHorizon: n.horizon,
    });
  }, [n]);
}
function RenderStats() {
  let eRef = useRef({
    t: -1,
    frames: 0,
  });
  useFrame(({ gl }) => {
    gl.info.autoReset = false;
    let n = performance.now();
    let r = eRef.current;
    if (r.t < 0) {
      r.t = n;
    }
    r.frames++;
    if (n - r.t >= 500) {
      let e = Math.round((r.frames * 1000) / (n - r.t));
      r.t = n;
      r.frames = 0;
      let { triangles, calls } = gl.info.render;
      useLighting.getState().set({
        stats: {
          triangles: triangles,
          calls: calls,
          fps: e,
        },
      });
    }
    gl.info.reset();
  });
  return null;
}
function StatsReadout() {
  let e = useLighting((e) => e.stats);
  let t = useQuality((e) => e.tier);
  let n = useQuality((e) => e.forced);
  return (
    <div
      style={{
        position: "fixed",
        left: 8,
        bottom: 8,
        padding: "6px 10px",
        borderRadius: 8,
        background: "rgba(28, 26, 61, 0.8)",
        color: "#EEF1F5",
        font: "12px/1.4 ui-monospace, monospace",
        pointerEvents: "none",
      }}
    >
      {t}
      {n ? " (forced)" : ""} · {e.fps} fps · tris {e.triangles.toLocaleString()} · calls {e.calls}{" "}
      per frame (scene + shadow pass when redrawn + bloom passes)
    </div>
  );
}
function DebugPanel({ mode }) {
  useToonPanel();
  useLightsPanel(mode);
  useBloomPanel();
  usePalettePanel();
  useQualityPanel();
  return (
    <Fragment>
      {mode === "planet" && <WindPanel />}
      {mode === "planet" && <TrackPanel />}
      {mode === "planet" && <TrainPanel />}
      {mode === "planet" && <CameraPanel />}
      {mode === "planet" && <WakePanel />}
      <StatsReadout />
    </Fragment>
  );
}
export function DebugCanvasTools({ mode }) {
  return (
    <Fragment>
      <Stats />
      <RenderStats />
      {mode === "planet" && <TrackLines />}
    </Fragment>
  );
}
export default DebugPanel;
