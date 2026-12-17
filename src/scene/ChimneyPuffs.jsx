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
import { InstancedBufferAttribute, Matrix4, Quaternion, Vector3 } from "three";
import { fC } from "../models/props.js";
import { Js } from "../planet/world.js";
import { jc } from "./buildings/glow.js";
import { GS } from "../three/materials.js";
import { Fa } from "../track/footprints.js";
import { hl } from "../train/runtime.js";
var ll = 2;
var ul = {
  period: 3.2,
  rise: 0.75,
  drift: 0.35,
  size: 0.2,
  grow: 0.12,
  above: 0.3,
};
var dl = [0.3, 0.75];
export function ChimneyPuffs({ animate }) {
  let tRef = useRef(null);
  let n = useMemo(() => Js.flatMap((e) => e.buildings), []);
  let r = n.length * ll;
  let i = useMemo(() => {
    let e = fC();
    e.setAttribute("instanceFade", new InstancedBufferAttribute(new Float32Array(r), 1));
    return e;
  }, [r]);
  jc([i]);
  let aRef = useRef(0);
  let o = useMemo(
    () => ({
      m: new Matrix4(),
      q: new Quaternion(),
      p: new Vector3(),
      s: new Vector3(),
      x: new Vector3(),
      z: new Vector3(),
      right: new Vector3(),
      toEye: new Vector3(),
    }),
    [],
  );
  useFrame(({ camera }, s) => {
    let c = tRef.current;
    if (!c) {
      return;
    }
    if (animate) {
      aRef.current += Math.min(s, 0.1);
    }
    let l = i.getAttribute("instanceFade");
    let { m: u, q, p: f, s: p, x, z, right, toEye } = o;
    let v = false;
    n.forEach((t, n) => {
      let i = 1 - hl(t.stopId).pose.colour;
      let o = Fa[t.kind][1];
      let s = x.set(1, 0, 0).applyQuaternion(t.quaternion);
      for (let m = 0; m < ll; m++) {
        let y = n * ll + m;
        if (i < 0.02) {
          c.setMatrixAt(y, u.makeScale(0, 0, 0));
          l.setX(y, 0);
          continue;
        }
        v = true;
        let b = animate ? (aRef.current / ul.period + m / ll + n * 0.37) % 1 : dl[m];
        f.copy(t.position)
          .addScaledVector(t.up, o + ul.above + ul.rise * b)
          .addScaledVector(s, 0.25 + ul.drift * b);
        toEye.copy(camera.position).sub(f);
        z.copy(toEye).addScaledVector(t.up, -toEye.dot(t.up)).normalize();
        right.crossVectors(t.up, z);
        q.setFromRotationMatrix(u.makeBasis(right, t.up, z));
        let ee = (ul.size + ul.grow * b) * (m === 0 ? 1 : 0.72);
        c.setMatrixAt(y, u.compose(f, q, p.setScalar(ee)));
        l.setX(y, i * Math.sin(Math.PI * Math.min(1, b * 1.15)) ** 0.6 * 0.95);
      }
    });
    c.visible = v;
    c.instanceMatrix.needsUpdate = true;
    l.needsUpdate = true;
  });
  return (
    <instancedMesh
      ref={tRef}
      args={[i, GS, r]}
      frustumCulled={false}
      renderOrder={2}
      visible={false}
    />
  );
}
