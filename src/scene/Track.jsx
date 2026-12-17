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
import { useEffect, useMemo, useRef } from "react";
import { Fragment } from "react/jsx-runtime";
import { Matrix4 } from "three";
import { Cc, Sc } from "../planet/sceneryCache.js";
import { ROUTE, qs } from "../planet/world.js";
import { ChunkedInstances, ChunkedMesh } from "./Chunked.jsx";
import { _o } from "./chunking.js";
import { Qm, Zm } from "./Stations.jsx";
import { Ka } from "./visibility.js";
import { RS } from "../three/materials.js";
import { Na, Pa } from "../track/trackGeometry.js";
import { getRuntime } from "../train/runtime.js";
import { Yc } from "../train/tunnel.js";
export function Track() {
  let e = useMemo(() => Na(), []);
  let t = useMemo(() => _o(Pa(ROUTE, qs), Ka()), []);
  useEffect(() => () => e.dispose(), [e]);
  return (
    <Fragment>
      <ChunkedMesh
        chunked={Cc()}
        material={RS}
        castShadow={true}
        receiveShadow={true}
        nearShadow={Qm}
      />
      <ChunkedInstances
        geometry={e}
        material={RS}
        chunked={t}
        castShadow={true}
        shadowDistance={Zm}
      />
    </Fragment>
  );
}
var eh = new Matrix4();
function TunnelArch({ arch }) {
  let tRef = useRef(null);
  let nRef = useRef({
    serial: 0,
    geometry: null,
    matrix: new Matrix4(),
  });
  useEffect(() => () => nRef.current.geometry?.dispose(), []);
  useFrame(({ gl }) => {
    let i = tRef.current;
    if (!i) {
      return;
    }
    let a = nRef.current;
    if (arch.serial !== a.serial) {
      let t = Yc(ROUTE, qs, arch.s, arch.facing);
      a.geometry?.dispose();
      a.geometry = t.geometry;
      a.matrix = t.matrix;
      a.serial = arch.serial;
      i.geometry = t.geometry;
    }
    let o = arch.scale > 0.001 && a.geometry !== null;
    if (o) {
      let t = arch.scale;
      i.matrix.multiplyMatrices(a.matrix, eh.makeScale(t, t, t));
      i.matrixWorldNeedsUpdate = true;
    }
    if (o || i.visible) {
      gl.shadowMap.needsUpdate = true;
    }
    i.visible = o;
  });
  return (
    <mesh
      ref={tRef}
      material={RS}
      matrixAutoUpdate={false}
      visible={false}
      castShadow={true}
      receiveShadow={true}
      frustumCulled={false}
    />
  );
}
export function TunnelArches() {
  let { trips } = getRuntime();
  return (
    <Fragment>
      {trips.arches.map((e, t) => (
        <TunnelArch arch={e} key={t} />
      ))}
    </Fragment>
  );
}
export function Tunnels() {
  return <ChunkedMesh chunked={Sc()} material={RS} castShadow={true} receiveShadow={true} />;
}
