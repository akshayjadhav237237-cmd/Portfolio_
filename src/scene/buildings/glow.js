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
import { useEffect, useLayoutEffect, useMemo } from "react";
import { Vector3, Vector4 } from "three";
import { cC } from "../../three/glowPoints.js";
export function jc(e) {
  useEffect(
    () => () => {
      for (let t of e) {
        t?.dispose();
      }
    },
    [],
  );
}
export function Mc(e, t) {
  if (e) {
    e.gain = t;
  }
}
export function Nc(e, t, n) {
  let r = useMemo(
    () =>
      n.map((e) => ({
        entry: {
          point: new Vector4(0, 0, 0, e.radius),
          level: 0,
          pinned: false,
        },
        gain: 1,
      })),
    [],
  );
  useLayoutEffect(() => {
    let i = t.current;
    if (!i) {
      return;
    }
    i.updateWorldMatrix(true, false);
    let a = new Vector3();
    let o = r.map((t, r) => {
      i.localToWorld(a.set(...n[r].at));
      t.entry.point.set(a.x, a.y, a.z, n[r].radius);
      t.entry.level = e.pose.lights * t.gain;
      e.glows.add(t);
      let o = cC(t.entry);
      return () => {
        e.glows.delete(t);
        o();
      };
    });
    return () => o.forEach((e) => e());
  }, [e, r]);
  return r;
}
