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
import { useMemo, useRef } from "react";
import { BoxGeometry, CylinderGeometry, OctahedronGeometry, SphereGeometry } from "three";
import { pC } from "../../models/props.js";
import { Nc, jc } from "./glow.js";
import { jf } from "../cursor.js";
import { Ff, SkillCrystals } from "../SkillCrystals.jsx";
import { mergeParts, paint } from "../../three/geometry.js";
import { _l } from "../../train/runtime.js";
var ip = 0.12;
var ap = {
  r: 0.6,
  h: 0.78,
};
var op = {
  at: [0, ip + ap.h + 0.02, -0.05],
  r: 0.64,
};
var sp = [0.12, 0.42, 0.72, 1.02, 1.32, 1.56];
var cp = 0.2;
var lp = {
  closedPitch: 0.3,
  openPitch: 0.9,
  closedSlide: -0.16,
  openSlide: 0.1,
  length: 0.92,
};
var up = [0, 0.04, 0];
var dp = 1.5;
var fp = 0.35;
function pp(e, t, n, r) {
  return sp.map((i) =>
    paint(new BoxGeometry(t, cp * e * 1.05, n), [...r], {
      at: [0, e * Math.sin(i), e * Math.cos(i)],
      rot: [-i, 0, 0],
    }),
  );
}
function mp() {
  let e = ap.r * Math.cos(Math.PI / 10);
  let t = [
    paint(
      new CylinderGeometry(0.8, 0.84, ip, 8),
      (e, { normal }) => (normal.y > 0.7 ? ["stone", "light"] : ["stone", "base"]),
      {
        at: [0, ip / 2, -0.05],
        rot: [0, Math.PI / 8, 0],
      },
    ),
    paint(
      new CylinderGeometry(ap.r, ap.r + 0.03, ap.h, 10),
      (e, { centroid }) => ["stone", centroid.y > ip + ap.h * 0.55 ? "light" : "base"],
      {
        at: [0, ip + ap.h / 2, -0.05],
        rot: [0, Math.PI / 10, 0],
      },
    ),
    paint(new CylinderGeometry(ap.r + 0.05, ap.r + 0.05, 0.06, 10), ["brass", "base"], {
      at: [0, ip + ap.h, -0.05],
      rot: [0, Math.PI / 10, 0],
    }),
    paint(new BoxGeometry(0.38, 0.5, 0.3), ["stone", "light"], {
      at: [0, 0.37, e + 0.06],
    }),
    paint(
      pC(0.3, 0.46, 0.2),
      (e, { normal }) => (Math.abs(normal.z) > 0.7 ? ["stone", "light"] : ["iron", "base"]),
      {
        at: [0, 0.62, e + 0.06],
        rot: [0, Math.PI / 2, 0],
      },
    ),
    paint(new BoxGeometry(0.2, 0.36, 0.02), ["wood-dark", "base"], {
      at: [0, 0.3, e + 0.215],
    }),
    paint(new BoxGeometry(0.5, 0.06, 0.2), ["stone", "base"], {
      at: [0, 0.03, e + 0.3],
    }),
  ];
  let n = [];
  for (let e of [-0.9, 0.9]) {
    let r = ap.r + 0.01;
    n.push(
      paint(new BoxGeometry(0.12, 0.2, 0.02), ["lantern", "base"], {
        at: [Math.sin(e) * r, 0.6, -0.05 + Math.cos(e) * r],
        rot: [0, e, 0],
      }),
    );
    t.push(
      paint(new BoxGeometry(0.17, 0.04, 0.05), ["stone", "light"], {
        at: [Math.sin(e) * r, 0.72, -0.05 + Math.cos(e) * r],
        rot: [0, e, 0],
      }),
    );
  }
  n.push(
    paint(new BoxGeometry(0.06, 0.08, 0.06), ["lantern", "base"], {
      at: [0.22, 0.54, e + 0.24],
    }),
  );
  return {
    body: t,
    window: n,
  };
}
function hp() {
  let e = mp();
  let t = paint(
    new SphereGeometry(op.r, 12, 4, 0, Math.PI * 2, 0, Math.PI / 2),
    (e, { centroid }) => ["teal", centroid.y > op.r * 0.55 ? "light" : "base"],
  );
  return {
    body: mergeParts([...e.body, Ff()]),
    window: mergeParts(e.window),
    dome: mergeParts([
      t,
      ...pp(op.r + 0.004, 0.17, 0.012, ["iron", "dark"]),
      paint(new OctahedronGeometry(0.05), ["brass", "light"], {
        at: [0, op.r + 0.03, 0],
      }),
    ]),
    shutter: mergeParts(pp(op.r + 0.02, 0.22, 0.02, ["teal", "dark"])),
    scope: mergeParts([
      paint(new CylinderGeometry(0.055, 0.075, lp.length, 8), ["brass", "base"], {
        at: [0, 0, lp.length / 2 - 0.25],
        rot: [Math.PI / 2, 0, 0],
      }),
      paint(new CylinderGeometry(0.08, 0.08, 0.05, 8), ["iron", "base"], {
        at: [0, 0, lp.length - 0.27],
        rot: [Math.PI / 2, 0, 0],
      }),
      paint(new BoxGeometry(0.06, 0.06, 0.12), ["iron", "base"], {
        at: [0, 0.07, 0.05],
      }),
    ]),
    lamps: [
      {
        at: [0.22, 0.54, ap.r + 0.45],
        radius: 1,
      },
      {
        at: [jf[1].at[0], 0.4, jf[1].at[1]],
        radius: 1.3,
      },
    ],
  };
}
var gp = (e) => {
  let t = Math.min(1, Math.max(0, e));
  return t * t * (3 - t * 2);
};
export function Observatory({ look: e, rt: t, animate: n }) {
  let rRef = useRef(null);
  let iRef = useRef(null);
  let aRef = useRef(null);
  let oRef = useRef(null);
  let s = useMemo(() => hp(), []);
  jc([s.body, s.window, s.dome, s.shutter, s.scope]);
  let [, c] = Nc(t, rRef, s.lamps);
  let lRef = useRef(new _l());
  useFrame((e, r) => {
    let s = Math.min(r, 0.1);
    let c = t.present && t.pose.story;
    let u = lRef.current.step(s, c, 1.6, 1.1, !n);
    let d = gp(u / 0.55);
    let f = gp((u - 0.4) / 0.6);
    if (iRef.current) {
      iRef.current.rotation.x = -d * dp;
    }
    if (aRef.current) {
      aRef.current.rotation.x = -(lp.closedPitch + (lp.openPitch - lp.closedPitch) * f);
    }
    if (oRef.current) {
      oRef.current.position.z = lp.closedSlide + (lp.openSlide - lp.closedSlide) * f;
    }
  });
  return (
    <group ref={rRef}>
      <mesh geometry={s.body} material={e.body} castShadow={true} receiveShadow={true} />
      <mesh geometry={s.window} material={e.window} />
      <group position={op.at} rotation-y={fp}>
        <mesh geometry={s.dome} material={e.body} castShadow={true} receiveShadow={true} />
        <group ref={iRef}>
          <mesh geometry={s.shutter} material={e.body} receiveShadow={true} />
        </group>
        <group ref={aRef} position={up} rotation-x={-lp.closedPitch}>
          <group ref={oRef} position-z={lp.closedSlide}>
            <mesh geometry={s.scope} material={e.body} />
          </group>
        </group>
      </group>
      <SkillCrystals rt={t} look={e} animate={n} pool={c} />
    </group>
  );
}
