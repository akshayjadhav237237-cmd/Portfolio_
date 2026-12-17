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
import { useLayoutEffect, useMemo, useRef } from "react";
import { Fragment } from "react/jsx-runtime";
import { InstancedBufferAttribute, Matrix4, Quaternion, Vector3 } from "three";
import { As, Fs, Os, Ss, ks, xs } from "../planet/clouds.js";
import { vc } from "../planet/sceneryCache.js";
import { sg } from "./Sheep.jsx";
import { lg, ug } from "./Train.jsx";
import { RS, XS } from "../three/materials.js";
import { hb, mb } from "../three/wind.js";
export function Clouds({ animate }) {
  let { cloud, island } = vc();
  let r = useMemo(() => {
    let e = cloud.clone();
    e.setAttribute("instanceFade", new InstancedBufferAttribute(new Float32Array(xs.count), 1));
    return e;
  }, [cloud]);
  let i = useMemo(() => As(), []);
  let aRef = useRef(null);
  let oRef = useRef(null);
  let sRef = useRef(0);
  let c = useMemo(
    () => ({
      state: {
        position: new Vector3(),
        scale: 1,
        fade: 0,
      },
      m: new Matrix4(),
      q: new Quaternion(),
      s: new Vector3(),
      up: new Vector3(),
      push: new Vector3(),
    }),
    [],
  );
  let l = (e) => {
    let t = sRef.current;
    let n = mb();
    let l = aRef.current;
    if (l) {
      let i = r.getAttribute("instanceFade");
      let { state, m, q, s, up, push } = c;
      for (let r = 0; r < xs.count; r++) {
        Os(r, t, n.dir, n.strength, state);
        state.position.addScaledVector(hb(state.position, n, push), sg);
        up.copy(state.position).normalize();
        q.setFromUnitVectors(lg, up);
        m.compose(state.position, q, s.set(state.scale, state.scale * 0.8, state.scale));
        l.setMatrixAt(r, m);
        i.setX(r, state.fade * ks(state.position.distanceTo(e.position)));
      }
      l.instanceMatrix.needsUpdate = true;
      i.needsUpdate = true;
    }
    let u = oRef.current;
    if (u) {
      let { m } = c;
      i.forEach((r, i) => {
        Fs(r, t, m);
        if (c.up.setFromMatrixPosition(m).distanceTo(e.position) < Ss.cameraHide) {
          m.scale(ug);
        }
        u.setMatrixAt(i, m);
      });
      u.instanceMatrix.needsUpdate = true;
    }
  };
  let uRef = useRef(null);
  useLayoutEffect(() => {
    if (uRef.current) {
      l(uRef.current);
    }
  });
  useFrame((t, n) => {
    uRef.current = t.camera;
    if (animate) {
      sRef.current += Math.min(n, 0.1);
    }
    l(t.camera);
  });
  return (
    <Fragment>
      <instancedMesh ref={aRef} args={[r, XS, xs.count]} frustumCulled={false} renderOrder={1} />
      <instancedMesh ref={oRef} args={[island, RS, Ss.count]} frustumCulled={false} />
    </Fragment>
  );
}
