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
import { Matrix4, PerspectiveCamera, Quaternion, Vector3 } from "three";
import { Fa, Ha } from "../track/footprints.js";
import { _a, ba } from "../track/route.js";
import { Sa } from "../track/trackGeometry.js";
import { CAR_SCALE } from "../train/consist.js";
import { Wa, Z } from "../ui/layout.js";
export var Q = {
  distance: 9,
  portraitDistance: 7,
  height: 3.6,
  yawDeg: -55,
  sky: 0.4,
  maxSky: 0.5,
  rise: 0.5,
  maxHeight: 6.5,
  top: 0.8,
  bottom: 0.85,
  side: 0.85,
  maxDistance: 13,
  lookAt: 0.62,
  clearance: 0.6,
  sightClearance: 0.25,
};
var qa = 75;
var Ja = Math.PI / 180;
export function Ya(e, t = 38, n = qa) {
  if (e >= 1) {
    return t;
  } else {
    return Math.min(n, (Math.atan(Math.tan((t * Ja) / 2) / e) * 2) / Ja);
  }
}
export function Xa(e, t = []) {
  let n = new Vector3();
  for (let t of e.buildings) {
    n.add(t.position);
  }
  n.divideScalar(e.buildings.length);
  if (t.length > 0) {
    let e = n.length();
    let r = 1;
    for (let e of t) {
      let t = e.weight ?? 1;
      n.addScaledVector(e.centre, t);
      r += t;
    }
    n.divideScalar(r).setLength(e);
  }
  let r = n.clone().normalize();
  let i = e.buildings.map((e) => Fa[e.kind]);
  let a = e.buildings[0].position;
  let o = e.buildings[e.buildings.length - 1].position;
  let s = a.distanceTo(o) + Math.max(...i.map((e) => e[0]));
  let c = Math.max(...i.map((e) => e[1]));
  let l = (e) => e.clone().addScaledVector(r, -e.dot(r)).normalize();
  let u = [];
  e.buildings.forEach((e, t) => {
    let [n, r, a] = i[t];
    for (let t of [-n / 2, n / 2]) {
      for (let n of [0, r]) {
        for (let r of [-a / 2, a / 2]) {
          u.push(new Vector3(t, n, r).applyQuaternion(e.quaternion).add(e.position));
        }
      }
    }
  });
  for (let e of t) {
    u.push(...e.points.map((e) => e.clone()));
  }
  return {
    centre: n,
    up: r,
    width: s,
    height: c,
    toTrack: l(e.frame.right.clone().multiplyScalar(-e.side)),
    along: l(e.frame.forward),
    corners: u,
  };
}
var Za = {
  eye: Q.clearance,
  sight: Q.sightClearance,
  reach: 0.85,
};
function Qa(e, t, n, r, i, a) {
  a.copy(e).sub(t).applyQuaternion(n);
  let o = Math.max(-a.z, 0.001);
  return a.set(a.x / o / (r * i), a.y / o / r, o);
}
function $a(e, t, n, r) {
  let i = e.clone().normalize();
  let a = t.centre.clone().sub(e);
  a.addScaledVector(i, -a.dot(i)).normalize();
  let o = a.multiplyScalar(Math.cos(n)).addScaledVector(i, Math.sin(n));
  return r.setFromRotationMatrix(new Matrix4().lookAt(e, e.clone().add(o), i));
}
export function eo(e, t, n, r, i = []) {
  let a = e.stop;
  let o = {
    distance: t.aspect < 1 ? Q.portraitDistance : Q.distance,
    height: Q.height,
    yawDeg: Q.yawDeg,
    ...a.framing,
    ...r,
  };
  let s = Xa(e, i);
  let c = o.yawDeg * Ja;
  let l = s.toTrack
    .clone()
    .multiplyScalar(Math.cos(c))
    .addScaledVector(s.along, Math.sin(c))
    .normalize();
  let u = s.centre.clone().addScaledVector(s.up, s.height * Q.lookAt);
  let d = Math.tan((t.fov * Ja) / 2);
  let f = s.centre.length();
  let p = Math.max(Q.maxDistance, o.distance);
  let m = new Vector3();
  let h = new Quaternion();
  let g = new Quaternion();
  let _ = new Vector3();
  let v = o.distance;
  let y = o.height;
  for (let e = 0; e < 16; e++) {
    let e = v / f;
    let r = s.up.clone().multiplyScalar(Math.cos(e)).addScaledVector(l, Math.sin(e)).normalize();
    let i = n.radius + Math.max(n.heightAt(r), 0) + Q.clearance;
    m.copy(r).multiplyScalar(Math.max(f + y * (v / o.distance), i));
    Ha(m, u, n, Za);
    let a = -Math.acos(Math.min(1, f / m.length())) - Math.atan((1 - Q.sky * 2) * d);
    let c = 0;
    for (let e = 0; e < 4; e++) {
      g.copy($a(m, s, a, h)).invert();
      let e = -Infinity;
      let n = Infinity;
      c = 0;
      for (let r of s.corners) {
        Qa(r, m, g, d, t.aspect, _);
        e = Math.max(e, _.y);
        n = Math.min(n, _.y);
        c = Math.max(c, Math.abs(_.x));
      }
      let r = Math.atan(e * d) - Math.atan(Q.top * d);
      let i = Math.atan(n * d) + Math.atan(Q.bottom * d);
      let o = r > 0 ? Math.min(r, Math.max(i, 0)) : i < 0 ? Math.max(i, r) : 0;
      if (Math.abs(o) <= 0.001) {
        break;
      }
      a += o;
    }
    if (y < Math.max(Q.maxHeight, o.height) && io(m, h, t.fov, f) > Q.maxSky) {
      y = Math.min(Math.max(Q.maxHeight, o.height), y + Q.rise);
    } else {
      if (c <= Q.side || v >= p) {
        break;
      }
      v = Math.min(p, v * 1.12);
    }
  }
  return {
    position: m,
    quaternion: h,
    target: u,
    up: s.up,
    params: {
      ...o,
      distance: v,
      height: y * (v / o.distance),
    },
  };
}
function to(e, t = Infinity) {
  let n = Wa(e, t);
  if (n.kind === "side") {
    return {
      x: (1 - n.footprint / e) / 2,
      y: 0.5,
    };
  } else {
    return {
      x: 0.5,
      y: Z.sheetSubjectY,
    };
  }
}
export function no(
  e,
  t = {
    x: 0.5,
    y: 0.5,
  },
  n = Infinity,
) {
  let r = to(e, n);
  if (Wa(e, n).kind === "side") {
    return {
      x: t.x - r.x,
      y: 0,
    };
  } else {
    return {
      x: 0,
      y: t.y - r.y,
    };
  }
}
export function ro(e, t, n, r = []) {
  let i = Xa(
    t,
    r.map((e) => ({
      ...e,
      weight: 1,
    })),
  );
  let a = new PerspectiveCamera(n.fov, n.aspect, 0.1, 1000);
  a.position.copy(e.position);
  a.quaternion.copy(e.quaternion);
  a.updateMatrixWorld();
  let o = i.centre
    .clone()
    .addScaledVector(i.up, i.height / 2)
    .project(a);
  return {
    x: (o.x + 1) / 2,
    y: (1 - o.y) / 2,
  };
}
function io(e, t, n, r) {
  let i = new Vector3(0, 0, -1).applyQuaternion(t);
  let a = new Vector3(0, 1, 0).applyQuaternion(t);
  let o = Math.tan((n * Ja) / 2);
  let s = new Vector3();
  let c = (t) => {
    s.copy(i)
      .addScaledVector(a, t * o)
      .normalize();
    let n = -e.dot(s);
    if (n < 0) {
      return false;
    } else {
      return e.lengthSq() - n * n < r * r;
    }
  };
  for (let e = 0; e <= 400; e++) {
    if (c(1 - (e * 2) / 400)) {
      return e / 400;
    }
  }
  return 1;
}
var ao = Math.PI / 180;
export var oo = {
  back: CAR_SCALE * 0.3,
  left: 0.3,
  height: 1.55,
  tiltDeg: 22,
  fov: 65,
  maxFov: 100,
  near: 0.05,
  lean: 0.5,
  arcLift: 1.6,
  stationYawDeg: 40,
};
export var so = {
  ...oo,
};
export function co(e, t = so) {
  return Ya(e, t.fov, t.maxFov);
}
var lo = _a();
var uo = new Matrix4();
var fo = new Vector3();
var po = new Vector3();
var mo = new Vector3();
var ho = new Quaternion();
var go = new Vector3(1, 0, 0);
export function _o(e, t, n, r, i, a, o = so) {
  ba(e, t, n - o.back, lo);
  let s = r * o.lean;
  let c = Math.cos(s);
  let l = Math.sin(s);
  let u = -o.left;
  let d = o.height;
  i.position
    .copy(lo.position)
    .addScaledVector(lo.up, Sa + d * c - u * l)
    .addScaledVector(lo.right, u * c + d * l);
  fo.copy(lo.right).multiplyScalar(c).addScaledVector(lo.up, -l);
  po.copy(lo.up).multiplyScalar(c).addScaledVector(lo.right, l);
  mo.copy(lo.forward).negate();
  i.quaternion.setFromRotationMatrix(uo.makeBasis(fo, po, mo));
  if (a) {
    i.quaternion.multiply(a);
  }
  i.quaternion.multiply(ho.setFromAxisAngle(go, -o.tiltDeg * ao)).normalize();
  return i;
}
export function vo(e, t = new Quaternion(), n = so) {
  let r = n.tiltDeg * ao;
  return t.setFromAxisAngle(go, r).multiply(e).multiply(ho.setFromAxisAngle(go, -r));
}
var yo = _a();
var bo = new Vector3();
var xo = new Vector3();
export function So(e, t, n, r, i = so) {
  ba(e, t, n - i.back, yo);
  bo.copy(yo.position)
    .addScaledVector(yo.up, Sa + i.height)
    .addScaledVector(yo.right, -i.left);
  xo.copy(r).sub(bo);
  return Math.atan2(-xo.dot(yo.right), xo.dot(yo.forward));
}
function Co(e, t, n, r, i = so) {
  return Math.abs(So(e, t, n, r, i));
}
export function wo(e, t, n, r, i = so, a = 8) {
  let o = i.stationYawDeg * ao;
  let s = 0.1;
  for (let c = 0; c <= a; c += s) {
    let a = n - c;
    if (Co(e, t, a, r, i) > o) {
      continue;
    }
    if (c === 0) {
      return a;
    }
    let l = a + s;
    let u = a;
    for (let n = 0; n < 20; n++) {
      let n = (l + u) / 2;
      if (Co(e, t, n, r, i) > o) {
        l = n;
      } else {
        u = n;
      }
    }
    return u;
  }
  return n - a;
}
export var To = {
  margin: ao * 12,
  reach: ao * 60,
  from: 4,
};
function Eo(e, t = so) {
  return Math.atan(Math.tan((co(e, t) * ao) / 2) * e);
}
export function Do(e, t, n = so) {
  if (t >= 1 || Math.abs(e) > To.reach) {
    return 0;
  }
  let r = Math.abs(e) - (Eo(t, n) - To.margin);
  if (r > 0) {
    return Math.sign(e) * r;
  } else {
    return 0;
  }
}
