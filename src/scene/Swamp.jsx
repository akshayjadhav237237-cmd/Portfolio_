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
import { InstancedBufferAttribute, Matrix4, OctahedronGeometry, Vector3 } from "three";
import { Ro } from "../planet/biomes.js";
import { Oo } from "../planet/config.js";
import { vc } from "../planet/sceneryCache.js";
import { ic2, rc, tc } from "../planet/swamp.js";
import { ChunkedInstances, ChunkedMesh, ko } from "./Chunked.jsx";
import { paintFaces } from "../three/geometry.js";
import { RS, WS, YS, ZS } from "../three/materials.js";
import { hb, mb } from "../three/wind.js";
var Jh = Ro.find((e) => e.id === "swamp");
var Yh = Jh.centre.clone().multiplyScalar(Oo.radius + 0.5);
var Xh = (Jh.radius + Jh.edge) * Oo.radius + 1;
var Zh = 25;
var Qh = 0.18;
function Ducks({ animate }) {
  let { swamp, duck } = vc();
  let rRef = useRef(null);
  let i = useMemo(() => new Matrix4(), []);
  let aRef = useRef(0);
  ko(rRef, Yh, Xh);
  let o = (e) => {
    let n = rRef.current;
    if (n) {
      swamp.ducks.forEach((t, r) => n.setMatrixAt(r, tc(t, e, i)));
      n.instanceMatrix.needsUpdate = true;
    }
  };
  useLayoutEffect(() => o(0));
  useFrame((t, n) => {
    if (animate && rRef.current?.visible) {
      aRef.current += Math.min(n, 0.1);
      o(aRef.current);
    }
  });
  if (swamp.ducks.length === 0) {
    return null;
  } else {
    return (
      <instancedMesh
        ref={rRef}
        args={[duck, RS, swamp.ducks.length]}
        frustumCulled={false}
        receiveShadow={true}
      />
    );
  }
}
function Fireflies({ animate }) {
  let { swamp } = vc();
  let n = swamp.fireflies.length;
  let r = useMemo(() => {
    let e = paintFaces(new OctahedronGeometry(0.035), ["lantern", "light"]);
    e.setAttribute("instanceFade", new InstancedBufferAttribute(new Float32Array(n).fill(0.5), 1));
    return e;
  }, [n]);
  let iRef = useRef(null);
  let a = useMemo(
    () => ({
      m: new Matrix4(),
      p: new Vector3(),
      push: new Vector3(),
    }),
    [],
  );
  let oRef = useRef(0);
  ko(iRef, Yh, Xh);
  let s = (e, n) => {
    let o = iRef.current;
    if (!o) {
      return;
    }
    let s = r.getAttribute("instanceFade");
    let c = mb();
    swamp.fireflies.forEach((t, r) => {
      let i = rc(t, e, a.p);
      if (n) {
        a.p.addScaledVector(hb(t.home, c, a.push), Qh);
      }
      o.setMatrixAt(r, ic2(a.p, 0.7 + i * 0.5, a.m));
      s.setX(r, n ? 0.15 + i * 0.85 : 0.6);
    });
    o.instanceMatrix.needsUpdate = true;
    s.needsUpdate = true;
  };
  useLayoutEffect(() => s(0, animate));
  useFrame((t, n) => {
    if (animate && iRef.current?.visible) {
      oRef.current += Math.min(n, 0.1);
      s(oRef.current, true);
    }
  });
  if (n === 0) {
    return null;
  } else {
    return <instancedMesh ref={iRef} args={[r, ZS, n]} frustumCulled={false} renderOrder={2} />;
  }
}
export function Swamp({ animate: e }) {
  let { swamp } = vc();
  return (
    <Fragment>
      {swamp.water && <ChunkedMesh chunked={swamp.water} material={WS} />}
      <ChunkedMesh chunked={swamp.body} material={RS} castShadow={true} />
      <ChunkedInstances
        geometry={swamp.reedModel}
        material={YS}
        chunked={swamp.reeds}
        maxDistance={Zh}
      />
      <Ducks animate={e} />
      <Fireflies animate={e} />
    </Fragment>
  );
}
