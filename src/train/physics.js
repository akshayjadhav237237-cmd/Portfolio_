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
import gsap from "gsap";
import { Matrix4, Quaternion, Vector3 } from "three";
import { _a, ba } from "../track/route.js";
import { Sa } from "../track/trackGeometry.js";
import { CAR_OFFSETS, CAR_SCALE, Qt } from "./consist.js";
export var oc = {
  cruise: 4.5,
  scale: 0.1,
  pause: 1,
};
export var sc = {
  ...oc,
};
export var cc = class {
  left = 0;
  arrived(e = sc.pause) {
    this.left = e;
  }
  tick(e, t) {
    return !t && ((this.left -= Math.min(e, 0.1)), this.left <= 0);
  }
};
var lc = new Vector3(1, 0, 0);
var uc = new Vector3(0, 0, 1);
export var dc = class {
  track;
  frames;
  f = _a();
  basis = new Matrix4();
  q = new Quaternion();
  lean = new Quaternion();
  pitch = new Quaternion();
  p = new Vector3();
  scale = new Vector3();
  constructor(e, t) {
    this.track = e;
    this.frames = t;
  }
  pose({ s, roll, grade, bob, squash = 0 }, a = new Matrix4()) {
    let o = ba(this.track, this.frames, s, this.f);
    this.basis.makeBasis(o.forward, o.up, o.right);
    this.q
      .setFromRotationMatrix(this.basis)
      .multiply(this.lean.setFromAxisAngle(lc, roll))
      .multiply(this.pitch.setFromAxisAngle(uc, Math.atan(grade)));
    this.p.copy(o.position).addScaledVector(o.up, Sa + bob);
    this.scale.set(1 - squash * 0.5, 1 + squash, 1 - squash * 0.5).multiplyScalar(CAR_SCALE);
    return a.compose(this.p, this.q, this.scale);
  }
};
export var fc = {
  tripTime: 2.2,
  accel: 24,
  brake: 26,
  jerk: 150,
  stiffness: 300,
  damping: 8.5,
  stagger: 0.08,
  leanGain: 0.0075,
  maxLean: (Math.PI / 180) * 8,
  leanTime: 0.12,
  bob: 0.014,
  squash: 0.08,
};
export var pc = {
  ...fc,
};
var mc = 1 / 240;
var hc = 0.07;
var gc = 0.8;
var _c = {
  hz: 3.2,
  zeta: 0.3,
};
var vc = (e, t, n) => Math.min(n, Math.max(t, e));
function yc(e, t, n, r) {
  let i = Math.abs(e);
  let a = 1 / (n * 2) + 1 / (r * 2);
  let o = t * t - a * 4 * i;
  if (o <= 0) {
    return Math.sqrt(i / a);
  } else {
    return (t - Math.sqrt(o)) / (a * 2);
  }
}
export function bc(e, t) {
  return -e / CAR_SCALE / t;
}
export function xc(e, t, n, r, i) {
  let a = Math.min(1, Math.abs(t) / Math.max(r, 0.000001));
  let o = (e / 0.9) * Math.PI * 2 + n;
  return i * a * (Math.sin(o) * 0.7 + Math.sin(o * 2.3 + 1.1) * 0.3);
}
function Sc(e, t, n = pc) {
  return vc(n.leanGain * e * t * t, -n.maxLean, n.maxLean);
}
function Cc(e, t) {
  let n = e.length;
  let r = Math.ceil(t * 3);
  let i = [];
  let a = 0;
  for (let e = -r; e <= r; e++) {
    let n = Math.exp(-(e * e) / (t * 2 * t));
    i.push(n);
    a += n;
  }
  let o = new Float64Array(n);
  for (let t = 0; t < n; t++) {
    let s = 0;
    for (let a = -r; a <= r; a++) {
      s += e[(((t + a) % n) + n) % n] * i[a + r];
    }
    o[t] = s / a;
  }
  return o;
}
export function wc(e, t, n = 1.2) {
  let r = e.count;
  let i = new Float64Array(r);
  let a = new Vector3();
  for (let n = 0; n < r; n++) {
    a.subVectors(t[(n + 1) % r].forward, t[(n - 1 + r) % r].forward);
    i[n] = a.dot(t[n].right) / (e.spacing * 2);
  }
  return Cc(i, n / e.spacing);
}
export function Tc(e) {
  let t = e.count;
  let n = new Float64Array(t);
  for (let r = 0; r < t; r++) {
    n[r] = (e.heights[(r + 1) % t] - e.heights[(r - 1 + t) % t]) / (e.spacing * 2);
  }
  return Cc(n, 2);
}
export function Ec(e, t, n) {
  let r = e.length;
  let i = n / t;
  let a = Math.floor(i);
  let o = ((a % r) + r) % r;
  return e[o] + (e[(o + 1) % r] - e[o]) * (i - a);
}
function Dc(e) {
  return (e.accel + e.brake * gc) / (e.jerk * 2);
}
function Oc(e, t = pc) {
  let n = Math.max(0.5, e - Dc(t));
  let r = 1 / (t.accel * 2) + 1 / (t.brake * 2 * gc);
  return (n * n) / (r * 4);
}
export function kc(e, t, n = pc) {
  return Math.max(1, Math.abs(e) / (Oc(t, n) * 0.97));
}
export function Ac(e, t = 1, n = pc) {
  let r = n.brake * gc * t;
  let i = Math.abs(e);
  return (i * r) / (n.jerk * 2 * t) + (i * i) / (r * 2);
}
function jc(e, t, n) {
  if (e.target === null) {
    e.v = 0;
    e.a = 0;
    return false;
  }
  let r = t.accel * e.scale;
  let i = t.brake * e.scale;
  let a = t.jerk * e.scale;
  let o = e.target - e.s;
  let s = Math.sign(o) || 1;
  let c = i * gc;
  let l = e.v * s;
  let u = Math.abs(o);
  if (!e.braking && l > 0 && u <= (l * c) / (a * 2) + (l * l) / (c * 2)) {
    e.braking = true;
  }
  let d = e.braking
    ? vc(-s * ((l * Math.abs(l)) / (Math.max(u, 0.000001) * 2)), -i, i)
    : vc((s * e.cruise - e.v) / hc, -Math.max(r, i), r);
  e.a += vc(d - e.a, -a * n, a * n);
  e.v += e.a * n;
  let f = e.s + e.v * n;
  if ((f - e.target) * s >= 0 || (Math.abs(o) < 0.002 && Math.abs(e.v) < 0.05)) {
    Object.assign(e, {
      s: e.target,
      v: 0,
      a: 0,
      target: null,
      braking: false,
    });
    return true;
  } else {
    e.s = f;
    return false;
  }
}
export var TrainSim = class {
  curvatureAt;
  t;
  motion;
  offsets = CAR_OFFSETS.map(() => 0);
  rolls = CAR_OFFSETS.map(() => 0);
  squash = 0;
  springs = CAR_OFFSETS.map(() => ({
    d: 0,
    v: 0,
  }));
  squashV = 0;
  carry = 0;
  history;
  head = 0;
  constructor(e, t = 0, n = pc) {
    this.curvatureAt = e;
    this.t = n;
    this.motion = {
      s: t,
      v: 0,
      a: 0,
      target: null,
      cruise: 0,
      braking: false,
      scale: 1,
    };
    this.history = new Float64Array(Math.ceil((CAR_OFFSETS.length * 0.5) / mc) + 2);
  }
  get moving() {
    return this.motion.target !== null;
  }
  get active() {
    let e = (e) => Math.abs(e) < 0.0001;
    let t = (e) => Math.abs(e) < 0.001;
    return (
      this.moving ||
      !this.springs.every((n) => e(n.d) && t(n.v)) ||
      !this.rolls.every(e) ||
      !e(this.squash) ||
      !t(this.squashV)
    );
  }
  vehicleS(e) {
    return this.motion.s + CAR_OFFSETS[e] + this.offsets[e];
  }
  setTarget(e, { scale = 1, cruise } = {}) {
    let r = this.motion;
    let i = e - r.s;
    if (Math.abs(i) < 1e-9 && Math.abs(r.v) < 1e-9) {
      r.target = null;
      return;
    }
    r.target = e;
    r.braking = false;
    r.scale = scale;
    let a = this.t.brake * gc * scale;
    r.cruise =
      cruise ?? yc(i, Math.max(0.5, this.t.tripTime - Dc(this.t)), this.t.accel * scale, a);
  }
  warp(e) {
    this.motion.s = e;
    this.motion.braking = false;
  }
  predict(e) {
    let t = {
      ...this.motion,
    };
    let n = Math.round(e / mc);
    for (let e = 0; e < n && t.target !== null; e++) {
      jc(t, this.t, mc);
    }
    return {
      s: t.s,
      v: t.v,
    };
  }
  jumpTo(e) {
    Object.assign(this.motion, {
      s: e,
      v: 0,
      a: 0,
      target: null,
      cruise: 0,
      braking: false,
      scale: 1,
    });
    for (let e of this.springs) {
      Object.assign(e, {
        d: 0,
        v: 0,
      });
    }
    this.offsets.fill(0);
    this.rolls.fill(0);
    this.history.fill(0);
    this.squash = 0;
    this.squashV = 0;
  }
  step(e) {
    this.carry += Math.min(e, 0.1);
    let t = false;
    while (this.carry >= mc) {
      this.carry -= mc;
      if (this.substep()) {
        t = true;
      }
    }
    return t;
  }
  substep() {
    let e = mc;
    let t = this.t;
    let n = this.motion;
    let r = jc(n, t, e);
    if (r) {
      this.squash = -t.squash;
      this.squashV = 0;
    }
    this.head = (this.head + 1) % this.history.length;
    this.history[this.head] = n.a;
    for (let n = 1; n < this.springs.length; n++) {
      let r = Math.round((n * t.stagger) / e);
      let i = this.history[(this.head - r + this.history.length * 4) % this.history.length];
      let a = this.springs[n];
      a.v += (-t.stiffness * a.d - t.damping * a.v - i) * e;
      a.d += a.v * e;
      this.offsets[n] = Qt * Math.tanh(a.d / Qt);
    }
    let i = 1 - Math.exp(-0.004166666666666667 / t.leanTime);
    for (let e = 0; e < this.rolls.length; e++) {
      let r = Sc(this.curvatureAt(this.vehicleS(e)), n.v, t);
      this.rolls[e] = this.rolls[e] + (r - this.rolls[e]) * i;
    }
    let a = Math.PI * 2 * _c.hz;
    this.squashV += (-a * a * this.squash - _c.zeta * 2 * a * this.squashV) * e;
    this.squash += this.squashV * e;
    return r;
  }
};
export var Nc = class {
  tl = gsap.timeline({
    paused: true,
  });
  clock = 0;
  get now() {
    return this.clock;
  }
  get busy() {
    return this.clock < this.tl.duration();
  }
  advance(e) {
    this.clock += e;
    this.tl.time(this.clock);
  }
  clear() {
    this.tl.clear();
    this.tl.time(0);
    this.clock = 0;
  }
};
