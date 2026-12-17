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
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import { Fragment } from "react/jsx-runtime";
import { Matrix4, MeshBasicMaterial, Vector3 } from "three";
import { motion } from "../content/motion.js";
import { Oo } from "../planet/config.js";
import { Ls } from "../planet/stations.js";
import { Js } from "../planet/world.js";
import { TIER_SETTINGS } from "../quality.js";
import { CampusHall } from "./buildings/CampusHall.jsx";
import { RelayStation } from "./buildings/RelayStation.jsx";
import { Cottage } from "./buildings/Cottage.jsx";
import { OfficeTower } from "./buildings/OfficeTower.jsx";
import { GalleryHouse } from "./buildings/GalleryHouse.jsx";
import { HomeStation } from "./buildings/HomeStation.jsx";
import { WaterTower } from "./buildings/WaterTower.jsx";
import { Observatory } from "./buildings/Observatory.jsx";
import { Workshop } from "./buildings/Workshop.jsx";
import { PostOffice } from "./buildings/PostOffice.jsx";
import { TrophyHall } from "./buildings/TrophyHall.jsx";
import { Vault } from "./buildings/Vault.jsx";
import { ChimneyPuffs } from "./ChimneyPuffs.jsx";
import { ko } from "./Chunked.jsx";
import { Of } from "./cursor.js";
import { InstancedProps } from "./InstancedProps.jsx";
import { MailPlane } from "./MailPlane.jsx";
import { useQuality } from "./Stage.jsx";
import { LabelLayout, StationLabel } from "./StationLabels.jsx";
import { Qi, useDebugFlags } from "../state/debug.js";
import { useJourney } from "../state/journey.js";
import { useLoading } from "../state/loading.js";
import { isStopAwake } from "../state/visited.js";
import { sleepAt, wakeAt } from "../state/wake.js";
import { paint, roundedBox, swatchColour } from "../three/geometry.js";
import { oC } from "../three/glowPoints.js";
import { RS } from "../three/materials.js";
import { Fa, Ia } from "../track/footprints.js";
import { fl, gl, hl, ul } from "../train/runtime.js";
var BUILDING_ANIMATORS = {
  homeStation: HomeStation,
  cottage: Cottage,
  campusHall: CampusHall,
  relayStation: RelayStation,
  vault: Vault,
  officeTower: OfficeTower,
  workshop: Workshop,
  waterTower: WaterTower,
  observatory: Observatory,
  trophyHall: TrophyHall,
  galleryHouse: GalleryHouse,
  postOffice: PostOffice,
};
export function Fm(e, t, n) {
  return fl(e, t, n);
}
export function Im(e, t) {
  e.traverse((e) => {
    let n = e;
    if (n.isMesh) {
      if (n.userData.caster === undefined) {
        n.userData.caster = n.castShadow;
      }
      n.castShadow = t && n.userData.caster === true;
    }
  });
}
var Lm = new MeshBasicMaterial({
  visible: false,
});
var Rm = new MeshBasicMaterial({
  color: swatchColour("sunflower", "light"),
  wireframe: true,
});
var zm = {
  lift: 0.32,
  stiffness: 320,
  damping: 14,
};
var Bm = 0.05;
var Vm = Of;
var Hm = (e) => e.intersections.some((e) => e.object.userData.tapTarget === true);
function Building({ spot: e, showHitBox, animate: n }) {
  let r = ul(e.stopId);
  let i = hl(e.stopId);
  let _Component = BUILDING_ANIMATORS[e.kind];
  let o = Ia(e.kind);
  let s = Fa[e.kind][1];
  let [stateC, setStateC] = useState(false);
  let uRef = useRef(false);
  let dRef = useRef(null);
  let fRef = useRef({
    x: 0,
    v: 0,
  });
  let pRef = useRef(null);
  let [m, h, g] = Fa[e.kind];
  ko(
    dRef,
    useMemo(() => e.position.clone().addScaledVector(e.up, h / 2), [e, h]),
    Math.hypot(m, h, g) / 2 + zm.lift,
  );
  useEffect(
    () => () => {
      if (uRef.current) {
        Vm(-1);
      }
    },
    [],
  );
  useFrame(({ camera, gl: t }, r) => {
    let a = dRef.current;
    if (!a) {
      return;
    }
    let o = Fm(i.centre, i.up, camera.position);
    if (o !== pRef.current) {
      pRef.current = o;
      Im(a, o);
      t.shadowMap.needsUpdate = true;
    }
    let s = fRef.current;
    if (!n) {
      s.x = 0;
      s.v = 0;
    } else {
      let e = stateC ? zm.lift : 0;
      let t = Math.min(r, 1 / 20) / 4;
      for (let n = 0; n < 4; n++) {
        s.v += (zm.stiffness * (e - s.x) - zm.damping * s.v) * t;
        s.x += s.v * t;
      }
    }
    a.position.y = s.x - Bm;
    a.scale.setScalar(i.pose.scale);
  });
  return (
    <group position={e.position} quaternion={e.quaternion}>
      <group ref={dRef} position={[0, -0.05, 0]}>
        <_Component spot={e} look={r} rt={i} animate={n} />
      </group>
      <mesh
        position={[0, o.centreY, 0]}
        material={showHitBox ? Rm : Lm}
        onPointerOver={(e) => {
          if (!Hm(e)) {
            e.stopPropagation();
            if (!uRef.current) {
              uRef.current = true;
              setStateC(true);
              Vm(1);
            }
          }
        }}
        onPointerOut={() => {
          if (uRef.current) {
            uRef.current = false;
            setStateC(false);
            Vm(-1);
          }
        }}
        onClick={(t) => {
          if (!Hm(t)) {
            t.stopPropagation();
            if (!(t.delta > 6)) {
              useJourney.getState().tapBuilding(e.stopId, e.id === e.stopId ? null : e.id);
            }
          }
        }}
      >
        <boxGeometry args={o.size} />
      </mesh>
      <StationLabel
        text={e.label}
        stop={e.stopId}
        base={e.position}
        up={e.up}
        height={s + 0.75}
        hovered={stateC}
      />
    </group>
  );
}
var Wm = Math.max(motion.wake.total, motion.wake.sleep) + 0.2;
function StationWake({ animate }) {
  let t = useThree((e) => e.invalidate);
  let nRef = useRef(0);
  useEffect(() => {
    let e = useJourney.subscribe(() => t());
    let n = useLoading.subscribe(() => t());
    return () => {
      e();
      n();
    };
  }, [t]);
  useFrame(({ camera }, i) => {
    let a = Math.min(i, 0.1);
    nRef.current += a;
    let o = nRef.current;
    let { visited, screen, destination, currentStop } = useJourney.getState();
    let d = useLoading.getState().ready;
    let f = TIER_SETTINGS[useQuality.getState().tier].storiesEverywhere;
    let p = false;
    for (let t of gl()) {
      let n = Qi.all || isStopAwake(t.id, visited);
      if (n !== t.awake && d) {
        t.awake = n;
        t.since = o;
      }
      let i = o - t.since;
      if (i < Wm) {
        p = true;
      }
      t.pose = t.awake ? wakeAt(i, !animate) : sleepAt(i, !animate);
      t.wake.uAwake.value = t.pose.colour;
      t.wake.uLights.value = t.pose.lights;
      t.present = screen === "journey" && destination === null && currentStop === t.id;
      t.storyOn =
        t.pose.story && (f || t.id === currentStop) && fl(t.centre, t.up, camera.position);
      if (t.storyOn && animate) {
        t.storyTime += a;
      }
      for (let e of t.glows) {
        e.entry.level = t.pose.lights * e.gain;
      }
    }
    oC(camera.position);
    if (p) {
      t();
    }
  }, -0.5);
  return null;
}
function Platforms() {
  let e = useMemo(() => {
    let e = Ls.platformHeight;
    return paint(
      roundedBox(1, e, 1, 0.03),
      (e, { normal }) => (normal.y > 0.7 ? ["stone", "light"] : ["stone", "base"]),
      {
        at: [0, e / 2, 0],
      },
    );
  }, []);
  useEffect(() => () => e.dispose(), [e]);
  let t = useMemo(
    () =>
      Js.map(({ platform }) => {
        let t = new Vector3(0, 1, 0).applyQuaternion(platform.quaternion);
        let n = platform.position.clone().addScaledVector(t, -0.04);
        return new Matrix4().compose(
          n,
          platform.quaternion,
          new Vector3(platform.length, 1, Ls.platformWidth),
        );
      }),
    [],
  );
  return <InstancedProps geometry={e} material={RS} matrices={t} castShadow={true} />;
}
var qm = new MeshBasicMaterial({
  visible: false,
});
var Jm = (e) => e.stopPropagation();
function PlanetHitArea() {
  return (
    <mesh material={qm} onPointerOver={Jm} onPointerMove={Jm} onClick={Jm}>
      <sphereGeometry args={[Oo.radius + 0.2, 32, 16]} />
    </mesh>
  );
}
export function Stations({ debug, animate: t }) {
  let n = useDebugFlags((e) => e.hitBoxes) && debug;
  return (
    <Fragment>
      <StationWake animate={t} />
      <Platforms />
      <LabelLayout />
      {Js.flatMap((e) => e.buildings).map((e) => (
        <Building spot={e} showHitBox={n} animate={t} key={e.id} />
      ))}
      <ChimneyPuffs animate={t} />
      <MailPlane animate={t} />
      <PlanetHitArea />
    </Fragment>
  );
}
export var Zm = 32;
export var Qm = {
  cls: 1,
  distance: Zm,
};
