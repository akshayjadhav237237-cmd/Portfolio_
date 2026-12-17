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
import { Nc, jc } from "./glow.js";
import { qp } from "./Workshop.jsx";
import { Fc, Xc, nl, tl } from "../MailPlane.jsx";
export function PostOffice({ look, rt, animate }) {
  let rRef = useRef(null);
  let iRef = useRef(null);
  let aRef = useRef(null);
  let o = useMemo(() => tl(), []);
  let s = useMemo(() => Fc(), []);
  jc([o.body, o.window, o.glow, s.body, s.prop, s.light]);
  Nc(rt, rRef, o.lamps);
  useFrame((e, r) => {
    let o = iRef.current;
    if (o) {
      let e = nl.parked;
      o.visible = e > 0.001;
      o.scale.setScalar(Math.max(0.001, e * e * (3 - e * 2)));
    }
    if (aRef.current && animate && rt.pose.story) {
      aRef.current.rotation.z += qp * Math.min(r, 0.1);
    }
  });
  return (
    <group ref={rRef}>
      <mesh geometry={o.body} material={look.body} castShadow={true} receiveShadow={true} />
      <mesh geometry={o.window} material={look.window} />
      <mesh geometry={o.glow} material={look.glow} />
      <group ref={iRef} position={Xc} rotation-y={Math.PI}>
        <mesh geometry={s.body} material={look.body} />
        <mesh ref={aRef} geometry={s.prop} material={look.body} position={s.propAt} />
        <mesh geometry={s.light} material={look.glow} />
      </group>
    </group>
  );
}
