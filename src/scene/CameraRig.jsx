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
import gsap from "gsap";
import { useEffect, useLayoutEffect, useState } from "react";
import { Matrix4, Quaternion, Vector3 } from "three";
import { Do, So, To, Ya, _o, co, eo, no, ro, so, vo } from "../camera/framing.js";
import { motion } from "../content/motion.js";
import { Oo } from "../planet/config.js";
import { Ai, ki } from "../planet/rocks.js";
import { Js, ROUTE, ac, heightAt, qs } from "../planet/world.js";
import { Ni } from "./sunUniforms.js";
import { zr } from "./TransitionVeil.jsx";
import { Zi } from "../state/debug.js";
import { useJourney } from "../state/journey.js";
import { Ha } from "../track/footprints.js";
import { ba } from "../track/route.js";
import { Nc } from "../train/physics.js";
import { al, getRuntime, nl } from "../train/runtime.js";
import { Zc } from "../train/tunnel.js";
export var Fi = {
  fov: 38,
  near: 0.1,
  far: 1200,
  start: Js[0].frame.up
    .clone()
    .add(new Vector3(0, 0.25, 0))
    .normalize()
    .multiplyScalar(Oo.radius * 3.2),
  minDistance: Oo.radius * 1.4,
  maxDistance: Oo.radius * 4,
};
export var Ii = 1.08;
export var Li = 0.22;
export var Ri = new Vector3(0, 1, 0);
var zi = Math.PI / 180;
var Bi = {
  yawMax: zi * 100,
  pitchUp: zi * 20,
  pitchDown: zi * 30,
  perHeight: 1.6,
};
var Vi = new Vector3(0, 1, 0);
var Hi = new Vector3(1, 0, 0);
var Ui = (e, t, n) => Math.min(n, Math.max(t, e));
var Wi = new Quaternion();
var Gi = class {
  yaw = 0;
  pitch = 0;
  dragging = false;
  glance = 0;
  idle = 0;
  tl = new Nc();
  snapped = false;
  glanceTarget = 0;
  get turned() {
    return this.yaw !== 0 || this.pitch !== 0;
  }
  get offFront() {
    return this.turned || this.glance !== 0;
  }
  glanceTo(e) {
    this.glanceTarget = e;
  }
  drag(e, t, n) {
    this.tl.clear();
    let r = Bi.perHeight / Math.max(n, 1);
    this.yaw = Ui(this.yaw + e * r, -Bi.yawMax, Bi.yawMax);
    this.pitch = Ui(this.pitch + t * r, -Bi.pitchDown, Bi.pitchUp);
    this.dragging = true;
    this.idle = 0;
  }
  release() {
    this.dragging = false;
    this.idle = 0;
  }
  stop() {}
  reset() {
    this.tl.clear();
    this.yaw = 0;
    this.pitch = 0;
    this.glance = 0;
    this.dragging = false;
    this.idle = 0;
    this.snapped = false;
  }
  returnHome(e = motion.camera.cabLookBack.duration, t = motion.camera.cabLookBack.ease) {
    this.dragging = false;
    if (this.turned) {
      this.tl.clear();
      this.tl.tl.to(
        this,
        {
          yaw: 0,
          pitch: 0,
          duration: e,
          ease: t,
        },
        0,
      );
    }
  }
  update(e, t, n = motion.camera.cabLookHold) {
    let r = Math.min(e, 0.1);
    let i = this.glanceTarget - this.glance;
    let a = i !== 0 && t && Math.abs(i) > 0.0001;
    if (a) {
      this.glance += i * (1 - Math.exp(-r / motion.camera.cabGlance));
    } else {
      this.glance = this.glanceTarget;
    }
    let o = this.head(r, t, n);
    if (a && o === "still") {
      return "moving";
    } else {
      return o;
    }
  }
  head(e, t, n) {
    if (this.tl.busy) {
      this.tl.advance(e);
      if (!this.tl.busy) {
        this.yaw = 0;
        this.pitch = 0;
      }
      return "moving";
    } else if (this.turned) {
      if (this.dragging || ((this.idle += e), this.idle < n)) {
        return "moving";
      } else if (t) {
        this.returnHome();
        return "moving";
      } else if (this.snapped) {
        return "moving";
      } else {
        this.snapped = true;
        return "snap";
      }
    } else {
      return "still";
    }
  }
  quaternion(e) {
    return e
      .setFromAxisAngle(Vi, this.glance + this.yaw)
      .multiply(Wi.setFromAxisAngle(Hi, this.pitch));
  }
};
var Ki = {
  turnNear: Math.PI * 0.7,
  turnFar: Math.PI * 1.8,
  inertiaTime: 0.22,
  flingWindow: 0.08,
  zoomTime: 0.12,
  wheel: 0.0011,
};
var qi = new Vector3(1, 0, 0);
var Ji = new Vector3(0, 1, 0);
var Yi = new Vector3(0, 0, 1);
var Xi = (e, t, n) => Math.min(n, Math.max(t, e));
var Zi2 = class {
  minDistance;
  maxDistance;
  quaternion = new Quaternion();
  distance;
  targetDistance;
  dragging = false;
  inertia = true;
  setInertia(e) {
    this.inertia = e;
    if (!e) {
      this.stop();
    }
  }
  spin = {
    yaw: 0,
    pitch: 0,
  };
  sinceMove = 0;
  q = new Quaternion();
  m = new Matrix4();
  v = new Vector3();
  constructor(e, t, n, r = Ji) {
    this.minDistance = t;
    this.maxDistance = n;
    this.distance = this.targetDistance = Xi(e.length(), t, n);
    this.quaternion.setFromRotationMatrix(this.m.lookAt(e, new Vector3(), r));
  }
  takeOver(e, t) {
    let n = this.v.copy(t ?? e.position).normalize();
    let r = new Vector3(0, 0, -1).applyQuaternion(e.quaternion);
    this.q.setFromUnitVectors(r, n.clone().negate());
    this.quaternion.copy(this.q).multiply(e.quaternion).normalize();
    this.distance = this.targetDistance = Xi(
      e.position.length(),
      this.minDistance,
      this.maxDistance,
    );
    this.stop();
  }
  stop() {
    this.spin.yaw = 0;
    this.spin.pitch = 0;
  }
  turnPerHeight() {
    let e = Xi((this.distance - this.minDistance) / (this.maxDistance - this.minDistance), 0, 1);
    return Ki.turnNear + (Ki.turnFar - Ki.turnNear) * e;
  }
  turn(e, t) {
    this.quaternion
      .multiply(this.q.setFromAxisAngle(Ji, e))
      .multiply(this.q.setFromAxisAngle(qi, -t))
      .normalize();
  }
  drag(e, t, n, r) {
    let i = this.turnPerHeight() / Math.max(n, 1);
    let a = -e * i;
    let o = t * i;
    this.turn(a, o);
    this.dragging = true;
    this.sinceMove = 0;
    if (r > 0) {
      this.spin.yaw += (a / r - this.spin.yaw) * 0.5;
      this.spin.pitch += (o / r - this.spin.pitch) * 0.5;
    }
  }
  release() {
    this.dragging = false;
    if (!this.inertia || this.sinceMove > Ki.flingWindow) {
      this.stop();
    }
  }
  zoom(e) {
    this.targetDistance = Xi(this.targetDistance * e, this.minDistance, this.maxDistance);
    if (!this.inertia) {
      this.distance = this.targetDistance;
    }
  }
  update(e) {
    let t = Math.min(e, 0.1);
    this.sinceMove += t;
    let n = false;
    if (!this.dragging && (this.spin.yaw !== 0 || this.spin.pitch !== 0)) {
      this.turn(this.spin.yaw * t, this.spin.pitch * t);
      let e = Math.exp(-t / Ki.inertiaTime);
      this.spin.yaw *= e;
      this.spin.pitch *= e;
      if (Math.abs(this.spin.yaw) + Math.abs(this.spin.pitch) < 0.001) {
        this.stop();
      }
      n = true;
    }
    let r = this.targetDistance - this.distance;
    if (Math.abs(r) > 0.0001) {
      this.distance += r * (1 - Math.exp(-t / Ki.zoomTime));
      n = true;
    } else {
      this.distance = this.targetDistance;
    }
    return n || this.dragging;
  }
  pose(e) {
    e.quaternion.copy(this.quaternion);
    e.position.copy(Yi).multiplyScalar(this.distance).applyQuaternion(this.quaternion);
    return e;
  }
};
function Qi(e, t, n) {
  let r = new Map();
  let i = {
    x: 0,
    y: 0,
  };
  let a = false;
  let o = t;
  let s = 0;
  let c = 0;
  let l = () => {
    let [e, t] = [...r.values()];
    if (e && t) {
      return Math.hypot(e.x - t.x, e.y - t.y);
    } else {
      return 0;
    }
  };
  let u = (e) => {
    if (e.pointerType !== "mouse" || e.button === 0) {
      r.set(e.pointerId, {
        x: e.clientX,
        y: e.clientY,
      });
      if (r.size === 1) {
        i = {
          x: e.clientX,
          y: e.clientY,
        };
        s = e.timeStamp;
      } else if (r.size === 2) {
        if (a) {
          o.release();
        }
        o.stop();
        a = false;
        c = l();
      }
    }
  };
  let d = (u) => {
    let d = r.get(u.pointerId);
    if (!d) {
      return;
    }
    let f = u.clientX - d.x;
    let p = u.clientY - d.y;
    d.x = u.clientX;
    d.y = u.clientY;
    if (r.size === 1) {
      if (!a) {
        if (Math.hypot(u.clientX - i.x, u.clientY - i.y) <= 6 || !n.begin("drag")) {
          return;
        }
        a = true;
        o = n.dragTarget?.() ?? t;
        e.setPointerCapture?.(u.pointerId);
      }
      o.drag(f, p, e.clientHeight, (u.timeStamp - s) / 1000);
      s = u.timeStamp;
      n.changed();
    } else if (r.size === 2) {
      let e = l();
      if (c > 0 && e > 0) {
        let r = c / e;
        if (n.begin(r > 1 ? "zoomOut" : "zoomIn")) {
          t.zoom(r);
        }
        n.changed();
      }
      c = e;
    }
  };
  let f = (e) => {
    if (
      r.delete(e.pointerId) &&
      (r.size === 0 && a && (o.release(), (a = false), n.changed()),
      r.size < 2 && (c = 0),
      r.size === 1)
    ) {
      let [e] = [...r.values()];
      i = {
        x: e.x,
        y: e.y,
      };
    }
  };
  let p = (e) => {
    e.preventDefault();
    let r = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 400 : 1);
    if (r === 0) {
      return;
    }
    let i = Math.exp(r * Ki.wheel);
    if (n.begin(i > 1 ? "zoomOut" : "zoomIn")) {
      t.zoom(i);
    }
    n.changed();
  };
  let m = e.style.touchAction;
  e.style.touchAction = "none";
  e.addEventListener("pointerdown", u);
  e.addEventListener("pointermove", d);
  e.addEventListener("pointerup", f);
  e.addEventListener("pointercancel", f);
  e.addEventListener("wheel", p, {
    passive: false,
  });
  return () => {
    e.style.touchAction = m;
    e.removeEventListener("pointerdown", u);
    e.removeEventListener("pointermove", d);
    e.removeEventListener("pointerup", f);
    e.removeEventListener("pointercancel", f);
    e.removeEventListener("wheel", p);
  };
}
var $i = () => ({
  position: new Vector3(),
  quaternion: new Quaternion(),
});
function ea(e, t) {
  e.position.copy(t.position);
  e.quaternion.copy(t.quaternion);
  return e;
}
var ta = new Matrix4();
function na(e, t, n, r = $i()) {
  r.position.copy(e);
  r.quaternion.setFromRotationMatrix(ta.lookAt(e, t, n));
  return r;
}
var ra = new Quaternion();
var ia = new Quaternion();
var aa = new Vector3();
var oa = new Vector3();
function sa(e, t, n, r, i, a = 0) {
  let o = e.position.length();
  let s = t.position.length();
  aa.copy(e.position).divideScalar(Math.max(o, 1e-9));
  oa.copy(t.position).divideScalar(Math.max(s, 1e-9));
  let c = aa.angleTo(oa);
  ra.setFromUnitVectors(aa, oa);
  let l = o + (s - o) * n + (i * 0.5 * (c / Math.PI) + a) * Math.sin(Math.PI * n);
  r.position.copy(aa).applyQuaternion(ia.identity().slerp(ra, n)).multiplyScalar(l);
  r.quaternion.slerpQuaternions(e.quaternion, t.quaternion, n);
  return r;
}
var ca = {
  back: 8.5,
  height: 4.2,
  ahead: 2.5,
  lookHeight: 0.6,
  clearance: 1.6,
};
var la = {
  eye: ca.clearance,
  sight: 0.3,
  reach: 0.8,
};
var ua = {
  position: new Vector3(),
  up: new Vector3(),
  forward: new Vector3(),
  right: new Vector3(),
};
var da = {
  position: new Vector3(),
  up: new Vector3(),
  forward: new Vector3(),
  right: new Vector3(),
};
var fa = new Vector3();
var pa = new Vector3();
function ma(e, t, n, r, i, a, o, s = new Vector3(), c = []) {
  ba(e, t, n - r * ca.back, ua);
  fa.copy(ua.position).addScaledVector(ua.up, ca.height);
  let l = a + Math.max(i(ua.up), 0) + ca.clearance;
  if (fa.length() < l) {
    fa.setLength(l);
  }
  ba(e, t, n + r * ca.ahead, da);
  s.copy(da.position).addScaledVector(da.up, ca.lookHeight);
  if (c.length) {
    Ha(
      fa,
      s,
      {
        radius: a,
        obstacles: c,
      },
      la,
    );
  }
  pa.copy(s);
  return na(fa, pa, ua.up, o);
}
var ha = {
  free: motion.camera.toFree,
  follow: motion.camera.toFollow,
  framing: motion.camera.toFraming,
  cab: motion.camera.toCab,
};
var ga = class {
  orbit;
  radius;
  mode = "free";
  previous = "free";
  from = $i();
  blend = {
    k: 1,
  };
  lift = 0;
  timeline = new Nc();
  constructor(e, t) {
    this.orbit = e;
    this.radius = t;
  }
  get blending() {
    return this.blend.k < 1;
  }
  get progress() {
    return this.blend.k;
  }
  go(e, t, n = {}) {
    if (e === "free" && this.mode !== "free") {
      this.orbit.takeOver(t, n.focus);
    }
    if (e !== this.mode) {
      this.previous = this.mode;
    }
    this.mode = e;
    this.lift = n.lift ?? 0;
    this.timeline.clear();
    if (n.cut) {
      this.blend.k = 1;
      return;
    }
    ea(this.from, t);
    this.blend.k = 0;
    let { duration, ease } = ha[e];
    this.timeline.tl.to(
      this.blend,
      {
        k: 1,
        duration: duration,
        ease: ease,
      },
      0,
    );
  }
  update(e, t, n) {
    if (this.blend.k < 1) {
      this.timeline.advance(Math.min(e, 0.1));
    }
    if (this.blend.k >= 1) {
      return ea(n, t);
    } else {
      return sa(this.from, t, this.blend.k, n, this.radius, this.lift);
    }
  }
};
var _a = null;
var va = () =>
  (_a ??= {
    heightAt: heightAt,
    radius: Oo.radius,
    obstacles: Ai(ki()),
  });
var ya = (e) => ({
  position: e.position.clone(),
  quaternion: e.quaternion.clone(),
});
var ba2 = class {
  camera;
  orbit = new Zi2(Fi.start, Fi.minDistance, Fi.maxDistance);
  director = new ga(this.orbit, Oo.radius);
  look = new Gi();
  lookQ = new Quaternion();
  headTurn = new Quaternion();
  station = new Vector3();
  fovFrom = Fi.fov;
  live = $i();
  shown = $i();
  focus = new Vector3();
  shot = null;
  shotKey = "";
  subject;
  shift = {
    x: 0,
    y: 0,
  };
  shiftKey = "";
  cuts = getRuntime().trips.cuts;
  constructor(e) {
    this.camera = e;
  }
  go(e, t = false) {
    let n = this.camera();
    let r = this.director.mode;
    let i = (e === "cab") != (r === "cab");
    if (e === "cab" && r !== "cab") {
      this.look.reset();
    }
    if (r === "cab" && e !== "cab") {
      if (t) {
        this.look.reset();
      } else {
        this.look.returnHome(ha[e].duration, ha[e].ease);
      }
    }
    this.fovFrom = n.fov;
    this.director.go(e, ya(n), {
      cut: t,
      focus: e === "free" ? this.focus : undefined,
      lift: i ? so.arcLift : 0,
    });
  }
  dragTarget() {
    if (this.director.mode === "cab") {
      return this.look;
    } else {
      return this.orbit;
    }
  }
  userBegins(e, t) {
    if (this.director.mode === "cab") {
      return e === "drag";
    } else {
      return (
        this.director.mode === "free" ||
        (e !== "zoomIn" && (t ? this.go("free") : zr(() => this.go("free", true)), true))
      );
    }
  }
  shotFor(e, t, n) {
    let r = `${e}|${t.toFixed(3)}|${n.toFixed(2)}|${Zi.version}`;
    if (r !== this.shotKey || !this.shot) {
      let i = Js.find((t) => t.stop.id === e);
      let a = ac(e);
      this.shot = eo(
        i,
        {
          aspect: t,
          fov: n,
        },
        va(),
        Zi.overrides[e],
        a,
      );
      this.subject = ro(
        this.shot,
        i,
        {
          aspect: t,
          fov: n,
        },
        a,
      );
      this.shotKey = r;
    }
    return this.shot;
  }
  glanceFor(e, t) {
    if (t >= 1) {
      return 0;
    }
    let n = getRuntime().sim.motion;
    if (n.target !== null && Math.abs(n.target - n.s) > To.from) {
      return 0;
    } else {
      return Do(So(ROUTE, qs, n.s, nl(e, this.station)), t);
    }
  }
  frame(e, t, n, r, i) {
    let { director, orbit, live, shown, look } = this;
    let u = t / Math.max(n, 1);
    let d = Ya(u);
    let { sim, trips } = getRuntime();
    if (trips.cuts !== this.cuts) {
      this.cuts = trips.cuts;
      if (director.mode === "follow" || director.mode === "cab") {
        this.go(director.mode, true);
      }
    }
    let m = useJourney.getState();
    look.glanceTo(director.mode === "cab" ? this.glanceFor(m.destination ?? m.currentStop, u) : 0);
    let h = look.update(r, i);
    if (h === "snap") {
      zr(() => look.reset());
    }
    let g = h !== "still";
    if (director.mode === "free") {
      let e = i && m.screen === "landing" && !orbit.dragging;
      if (e) {
        orbit.turn(motion.landing.spin * Math.min(r, 0.1), 0);
      }
      g = orbit.update(r) || e || g;
      orbit.pose(live);
      this.focus.set(0, 0, 0);
    } else if (director.mode === "cab") {
      _o(ROUTE, qs, sim.motion.s, sim.rolls[0] ?? 0, live, look.quaternion(this.lookQ));
      this.focus.copy(live.position);
    } else if (director.mode === "follow") {
      let e = trips.arches
        .filter((e) => e.scale > 0.01 && e.facing === trips.dir)
        .flatMap((e) => Zc(ROUTE, qs, e.s, e.facing, e.scale));
      ma(ROUTE, qs, al(sim.motion.s), trips.dir, heightAt, Oo.radius, live, this.focus, e);
    } else {
      let e = this.shotFor(m.currentStop, u, d);
      ea(live, e);
      this.focus.copy(e.target);
    }
    director.update(r, live, shown);
    e.position.copy(shown.position);
    e.quaternion.copy(shown.quaternion);
    e.updateMatrixWorld();
    let _ = director.mode === "cab" ? co(u) : d;
    let v = director.blending ? this.fovFrom + (_ - this.fovFrom) * director.progress : _;
    let y =
      director.mode === "cab" || (director.blending && director.previous === "cab")
        ? so.near
        : Fi.near;
    if (e.fov !== v || e.near !== y) {
      e.fov = v;
      e.near = y;
      e.updateProjectionMatrix();
    }
    Ni.quaternion.copy(e.quaternion);
    if (look.offFront) {
      Ni.quaternion.multiply(vo(look.quaternion(this.lookQ), this.headTurn).invert());
    }
    Ni.valid = true;
    let b =
      Zi.dockPreview || (m.screen === "journey" && m.card !== null)
        ? no(t, director.mode === "framing" ? this.subject : undefined, n)
        : {
            x: 0,
            y: 0,
          };
    let ee = `${b.x.toFixed(4)}|${b.y.toFixed(4)}`;
    if (ee !== this.shiftKey) {
      this.shiftKey = ee;
      gsap.killTweensOf(this.shift);
      if (i) {
        gsap.to(this.shift, {
          ...b,
          ...motion.camera.dock,
        });
      } else {
        Object.assign(this.shift, b);
      }
    }
    if (this.shift.x !== 0 || this.shift.y !== 0) {
      e.setViewOffset(t, n, this.shift.x * t, this.shift.y * n, t, n);
    } else if (e.view?.enabled) {
      e.clearViewOffset();
    }
    Zi.mode = director.mode;
    return g || director.blending;
  }
};
export function CameraRig({ animate, startFraming = false }) {
  let n = useThree((e) => e.gl);
  let r = useThree((e) => e.get);
  let i = useThree((e) => e.invalidate);
  let [a] = useState(() => new ba2(() => r().camera));
  useLayoutEffect(() => {
    if (startFraming || useJourney.getState().screen === "journey") {
      a.go("framing", true);
    }
    if (useJourney.getState().cab) {
      a.go("cab", true);
    }
    return () => {
      Ni.valid = false;
    };
  }, []);
  useEffect(() => {
    a.orbit.setInertia(animate);
    return Qi(n.domElement, a.orbit, {
      begin: (t) => a.userBegins(t, animate),
      changed: () => i(),
      dragTarget: () => a.dragTarget(),
    });
  }, [n, a, animate, i]);
  useEffect(
    () =>
      useJourney.subscribe((t, n) => {
        if (t.screen === "landing" && n.screen !== "landing") {
          if (a.director.mode !== "free") {
            if (animate) {
              a.go("free");
            } else {
              zr(() => a.go("free", true));
            }
          }
          i();
        } else if (t.cab !== n.cab) {
          let n = t.cab ? "cab" : t.destination ? "follow" : "framing";
          if (animate) {
            a.go(n);
          } else {
            zr(() => a.go(n, true));
          }
          i();
        } else if (!t.cab) {
          if (t.destination && t.destination !== n.destination) {
            if (animate) {
              a.go("follow");
            }
          } else if (!t.destination && n.destination) {
            if (animate) {
              if (a.director.mode === "follow") {
                a.go("framing");
              }
            } else {
              a.go("framing", true);
            }
            i();
          } else if (
            t.framingRequests !== n.framingRequests &&
            !t.destination &&
            a.director.mode !== "framing"
          ) {
            if (animate) {
              a.go("framing");
            } else {
              zr(() => a.go("framing", true));
            }
            i();
          }
        }
      }),
    [a, animate, i],
  );
  useFrame(({ camera, size }, r) => {
    let o = a.frame(camera, size.width, size.height, r, animate);
    if (!animate && o) {
      i();
    }
  }, -1);
  return null;
}
