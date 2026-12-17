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
import { AC, KC, dC } from "../../models/props.js";
import { Nc, jc } from "./glow.js";
import { Smoke } from "../Smoke.jsx";
import { _l } from "../../train/runtime.js";
var Au = 1.75;
var ju = {
  every: 7,
  for: 3,
  raised: 2.45,
  swing: 0.35,
  speed: 9,
  rest: 0.12,
};
var Mu = (e) => e * e * (3 - e * 2);
export function Cottage({ look, rt: t, animate: n }) {
  let rRef = useRef(null);
  let iRef = useRef(null);
  let aRef = useRef(null);
  let oRef = useRef(null);
  let s = useMemo(() => KC(AC), []);
  let c = useMemo(() => dC(["petal", "base"]), []);
  jc([s.body, s.window, s.glow, s.flowers, s.door, c.body, c.arm]);
  Nc(t, rRef, s.glows);
  let l = look.sway({
    height: 0.7,
    amount: 0.05,
  });
  let uRef = useRef({
    door: new _l(),
    out: new _l(),
    outFor: 0,
  });
  useFrame((e, r) => {
    let c = Math.min(r, 0.1);
    let l = !n;
    let d = uRef.current;
    let f = t.present && t.pose.story;
    let p = d.out.step(c, f && d.door.value > 0.9, 0.6, 0.45, l);
    let m = d.door.step(c, f || p > 0.02, 0.45, 0.4, l);
    if (iRef.current) {
      iRef.current.rotation.y = -Mu(m) * Au;
    }
    let h = aRef.current;
    if (h) {
      let e = Mu(p);
      h.visible = p > 0.001 && t.pose.figures > 0.001;
      h.position.set(
        s.inside[0] + (s.doorstep[0] - s.inside[0]) * e,
        s.inside[1] + (s.doorstep[1] - s.inside[1]) * e,
        s.inside[2] + (s.doorstep[2] - s.inside[2]) * e,
      );
      h.scale.setScalar(Math.max(0.001, t.pose.figures));
    }
    d.outFor = p >= 1 ? d.outFor + c : 0;
    if (oRef.current) {
      let e = p >= 1 && (l || d.outFor % ju.every < ju.for);
      oRef.current.rotation.z = e
        ? ju.raised + (l ? 0 : ju.swing * Math.sin(d.outFor * ju.speed))
        : ju.rest;
    }
  });
  return (
    <group ref={rRef}>
      <mesh geometry={s.body} material={look.body} castShadow={true} receiveShadow={true} />
      <mesh geometry={s.window} material={look.window} />
      <mesh geometry={s.glow} material={look.glow} />
      <mesh geometry={s.flowers} material={l} />
      <group ref={iRef} position={s.hinge}>
        <mesh
          geometry={s.door}
          material={look.body}
          position={[-s.hinge[0], -s.hinge[1], -s.hinge[2]]}
          receiveShadow={true}
        />
      </group>
      <group ref={aRef} visible={false}>
        <mesh geometry={c.body} material={look.body} />
        <mesh
          ref={oRef}
          geometry={c.arm}
          material={look.body}
          position={c.shoulder}
          rotation-z={ju.rest}
        />
      </group>
      <Smoke rt={t} at={s.chimneyTop} animate={n} />
    </group>
  );
}
