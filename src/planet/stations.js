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
import { Matrix4, Quaternion, Vector3 } from "three";
import { ma } from "../track/route.js";
export var Ls = {
  platformOffset: 1.3,
  platformWidth: 1,
  platformHeight: 0.16,
  singleLength: 4.2,
  clusterSpacing: 3.2,
  buildingOffset: 3.4,
  levelMargin: 1.4,
  padOffset: 2.4,
  padRadius: 2.5,
  padFalloff: 1.8,
};
var Rs = (e) => new Vector3(...e.direction).normalize();
function zs(e) {
  if (e.building === "cluster") {
    return e.platformOrder ?? e.childIds ?? [];
  } else {
    return [e.id];
  }
}
function Bs(e) {
  let t = e.building === "cluster" ? zs(e).length : 0;
  if (t > 1) {
    return t * Ls.clusterSpacing + 0.6;
  } else {
    return Ls.singleLength;
  }
}
export function Vs(e) {
  return e.map((e) => ({
    dir: Rs(e),
    halfLength: Bs(e) / 2 + Ls.levelMargin,
  }));
}
export function Hs(e, t) {
  let n = t.clone().addScaledVector(e, -t.dot(e)).normalize();
  let r = new Vector3().crossVectors(e, n);
  return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(r, e, n));
}
function Us(e, t) {
  let n = e.jobs.find((e) => e.id === t);
  if (n?.building) {
    return {
      label: n.company,
      kind: n.building,
    };
  }
  let r = e.projects.find((e) => e.id === t);
  if (r) {
    return {
      label: r.shortName ?? r.name,
      kind: r.building,
    };
  }
  throw Error(`Unknown cluster child "${t}"`);
}
export function Ws(e, t, n) {
  let r = e.radius;
  return n.stops.map((i) => {
    let a = ma(e.dirs, Rs(i));
    let o = t[a];
    let s = e.heights[a];
    let c = i.side === "right" ? 1 : -1;
    let l = o.right.clone().multiplyScalar(c);
    let u = l.clone().negate();
    let d = (e, t) => {
      let n = o.position.clone().addScaledVector(l, e).addScaledVector(o.forward, t).normalize();
      return {
        up: n,
        position: n.clone().multiplyScalar(r + s),
      };
    };
    let f = zs(i);
    let p = f.map((e, t) => {
      let r = (t - (f.length - 1) / 2) * Ls.clusterSpacing;
      let { up, position } = d(Ls.buildingOffset, r);
      let s =
        i.building === "cluster"
          ? Us(n, e)
          : {
              label: i.title,
              kind: i.building,
            };
      return {
        id: e,
        stopId: i.id,
        ...s,
        up: up,
        position: position,
        quaternion: Hs(up, u),
      };
    });
    let m = Bs(i);
    let h = d(Ls.platformOffset, 0);
    let g = Math.max(0, m / 2 - Ls.padRadius);
    let _ = {
      a: d(Ls.padOffset, -g).up,
      b: d(Ls.padOffset, g).up,
      radius: Ls.padRadius,
      falloff: Ls.padFalloff,
      height: s,
    };
    return {
      stop: i,
      index: a,
      s: a * e.spacing,
      frame: o,
      side: c,
      height: s,
      platform: {
        position: h.position,
        quaternion: Hs(h.up, u),
        length: m,
      },
      buildings: p,
      pad: _,
    };
  });
}
