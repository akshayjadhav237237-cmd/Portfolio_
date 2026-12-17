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
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { Matrix4, Vector3 } from "three";
import { content } from "../content/content.js";
import { ia } from "../math/sphere.js";
import { Oo } from "../planet/config.js";
import { vc } from "../planet/sceneryCache.js";
import { Io, Lo } from "../planet/vegetation.js";
import { Of } from "./cursor.js";
import { rg } from "./FloatingLanterns.jsx";
import { Ya, ao, oo } from "./visibility.js";
import { RS } from "../three/materials.js";
var ig = {
  dip: 0.16,
  speed: 0.45,
};
var ag = new Vector3(0, 0.9, 0.25);
export function Sheep({ animate }) {
  let { sheep } = vc();
  let n = useThree((e) => e.gl);
  let r = useThree((e) => e.invalidate);
  let iRef = useRef(null);
  let a = sheep.spots.length;
  let oRef = useRef(new Float32Array(a).fill(-1));
  let cRef = useRef(null);
  let lRef = useRef(null);
  let uRef = useRef(0);
  let d = useMemo(
    () => ({
      m: new Matrix4(),
      r: new Matrix4(),
      s: new Matrix4(),
      out: new Matrix4(),
      p: new Vector3(),
      ndc: new Vector3(),
    }),
    [],
  );
  let fRef = useRef(false);
  let pRef = useRef(false);
  let m = useMemo(() => sheep.spots.map((e, t) => t * 2.39), [sheep]);
  let h = useMemo(
    () => [...new Set(sheep.spots.flatMap((e) => oo(e.dir.clone().multiplyScalar(Oo.radius), 1)))],
    [sheep],
  );
  useEffect(() => {
    let e = () => {
      if (iRef.current) {
        iRef.current.visible = ao(h);
      }
    };
    e();
    return Ya(e);
  }, [h]);
  useLayoutEffect(() => {
    let e = n.domElement.parentElement;
    if (e) {
      cRef.current = rg(e);
      return () => {
        cRef.current?.dispose();
        cRef.current = null;
      };
    }
  }, [n]);
  let g = (n, r) => {
    let { m: i, r: a, s } = d;
    let { lift, stretch } = Lo(oRef.current[n]);
    let f = animate ? ig.dip * Math.max(0, Math.sin(uRef.current * ig.speed + m[n])) ** 3 : 0;
    let p = 1 / Math.sqrt(stretch);
    i.makeTranslation(0, lift, 0);
    a.makeRotationX(f * (lift > 0 ? 0 : 1));
    s.makeScale(p, stretch, p);
    return r.copy(sheep.spots[n].matrix).multiply(i).multiply(a).multiply(s);
  };
  let _ = () => {
    let e = iRef.current;
    if (e) {
      for (let t = 0; t < a; t++) {
        e.setMatrixAt(t, g(t, d.out));
      }
      e.instanceMatrix.needsUpdate = true;
    }
  };
  useLayoutEffect(() => {
    _();
    iRef.current?.computeBoundingSphere();
  });
  useFrame(({ camera, size }, r) => {
    let s = iRef.current;
    if (!s) {
      return;
    }
    let m = Math.min(r, 0.1);
    if (animate) {
      uRef.current += m;
      for (let e = 0; e < a; e++) {
        if (oRef.current[e] >= 0) {
          oRef.current[e] = oRef.current[e] + m > Io.duration ? -1 : oRef.current[e] + m;
        }
      }
      if (s.visible) {
        _();
      }
    }
    let h = cRef.current;
    let v = lRef.current;
    if (!h || !v) {
      return;
    }
    let { p, ndc } = d;
    p.copy(ag).applyMatrix4(g(v.sheep, d.out));
    ndc.copy(p).project(camera);
    if (
      performance.now() - v.at <= Io.bubble * 1000 &&
      ndc.z < 1 &&
      Math.abs(ndc.x) <= 1 &&
      Math.abs(ndc.y) <= 1 &&
      ia(camera.position, p, Oo.radius + 0.3)
    ) {
      h.place(((ndc.x + 1) / 2) * size.width, ((1 - ndc.y) / 2) * size.height);
      if (!fRef.current) {
        h.show(content.ui.scenery.baa, pRef.current);
      }
      fRef.current = true;
      pRef.current = false;
    } else {
      if (fRef.current) {
        h.hide();
      }
      fRef.current = false;
      if (performance.now() - v.at > Io.bubble * 1000) {
        lRef.current = null;
      }
    }
  });
  if (a === 0) {
    return null;
  } else {
    return (
      <instancedMesh
        ref={iRef}
        args={[sheep.model, RS, a]}
        receiveShadow={true}
        onClick={(t) => {
          t.stopPropagation();
          if (t.delta > 6 || t.instanceId === undefined) {
            return;
          }
          let n = t.instanceId;
          if (animate && oRef.current[n] < 0) {
            oRef.current[n] = 0.0001;
          }
          lRef.current = {
            sheep: n,
            at: performance.now(),
          };
          fRef.current = false;
          pRef.current = animate;
          r();
          window.setTimeout(() => r(), Io.bubble * 1000 + 60);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          Of(1);
        }}
        onPointerOut={() => Of(-1)}
      />
    );
  }
}
export var sg = 0.35;
