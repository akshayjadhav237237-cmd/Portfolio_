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
import { Vector3 } from "three";
import { wo } from "../camera/framing.js";
import { Js, ROUTE, qs } from "../planet/world.js";
import { useJourney } from "../state/journey.js";
import { isStopAwake } from "../state/visited.js";
import { ASLEEP, AWAKE } from "../state/wake.js";
import { LS } from "../three/materials.js";
import { createToonMaterial, yb } from "../three/toonMaterial.js";
import { $t, TRAIN_CENTRE, en } from "./consist.js";
import { Ec, Tc, TrainSim, cc, dc, wc } from "./physics.js";
import { TripController } from "./trips.js";
var $c = null;
function el(e) {
  let t = Js.find((t) => t.stop.id === e);
  if (!t) {
    throw Error(`Unknown stop "${e}"`);
  }
  return t;
}
export function tl(e) {
  return en(el(e).s, ROUTE.length);
}
export function nl(e, t = new Vector3()) {
  let { buildings } = el(e);
  t.set(0, 0, 0);
  for (let e of buildings) {
    t.add(e.position);
  }
  return t.divideScalar(Math.max(buildings.length, 1));
}
function rl(e) {
  return $t(wo(ROUTE, qs, tl(e), nl(e)), ROUTE.length);
}
export function il(e, t) {
  if (t) {
    return rl(e);
  } else {
    return tl(e);
  }
}
export var al = (e) => e - TRAIN_CENTRE;
export function jumpToStop(e, t = false) {
  useJourney.setState({
    currentStop: e,
    destination: null,
  });
  if ($c) {
    $c.trips.jumpTo(il(e, t));
  }
}
export function getRuntime() {
  if ($c) {
    return $c;
  }
  let e = wc(ROUTE, qs);
  let { currentStop, cab } = useJourney.getState();
  let r = new TrainSim((t) => Ec(e, ROUTE.spacing, t), il(currentStop, cab));
  $c = {
    sim: r,
    trips: new TripController(r, ROUTE.length, Js.length),
    poser: new dc(ROUTE, qs),
    grade: Tc(ROUTE),
    loop: new cc(),
  };
  return $c;
}
var cl = new Map();
function ll() {
  let e = yb(0);
  let t = new Map();
  let n = (e, n) => {
    let r = t.get(e);
    if (!r) {
      t.set(e, (r = n()));
    }
    return r;
  };
  return {
    wake: e,
    body: createToonMaterial({
      palette: LS,
      wake: e,
    }),
    window: createToonMaterial({
      palette: LS,
      emissive: 1.35,
      wake: e,
    }),
    glow: createToonMaterial({
      palette: LS,
      emissive: 2.6,
      wake: e,
    }),
    sway: (t) =>
      n(`sway:${t.height}:${t.amount}`, () =>
        createToonMaterial({
          palette: LS,
          sway: t,
          wake: e,
        }),
      ),
    flutter: (t) =>
      n(`flutter:${t.length}:${t.amount}`, () =>
        createToonMaterial({
          palette: LS,
          flutter: t,
          wake: e,
        }),
      ),
    plain: (t, n = 0) =>
      createToonMaterial({
        palette: t,
        plainMap: true,
        emissive: n,
        wake: e,
      }),
  };
}
export function ul(e) {
  let t = cl.get(e);
  if (!t) {
    cl.set(e, (t = ll()));
  }
  return t;
}
var dl = {
  near: 24,
  horizon: -0.1,
};
export function fl(e, t, n) {
  let r = n.x - e.x;
  let i = n.y - e.y;
  let a = n.z - e.z;
  let o = Math.hypot(r, i, a);
  if (o > dl.near) {
    return false;
  } else {
    return o < 0.000001 || (r * t.x + i * t.y + a * t.z) / o > dl.horizon;
  }
}
var pl = [...useJourney.getState().visited];
var ml = new Map(
  Js.map((e) => {
    let n = new Vector3();
    for (let t of e.buildings) {
      n.add(t.position);
    }
    n.divideScalar(e.buildings.length);
    let a = isStopAwake(e.stop.id, pl);
    let o = {
      id: e.stop.id,
      wake: ul(e.stop.id).wake,
      centre: n,
      up: n.clone().normalize(),
      awake: a,
      since: -Infinity,
      pose: {
        ...(a ? AWAKE : ASLEEP),
      },
      present: false,
      storyOn: false,
      storyTime: 0,
      glows: new Set(),
    };
    o.wake.uAwake.value = o.pose.colour;
    o.wake.uLights.value = o.pose.lights;
    return [o.id, o];
  }),
);
export function hl(e) {
  return ml.get(e);
}
export function gl() {
  return ml.values();
}
export var _l = class {
  value = 0;
  step(e, t, n, r, i = false) {
    let a = +!!t;
    if (i) {
      return (this.value = a);
    }
    let o = t ? 1 / n : -1 / r;
    this.value = Math.min(1, Math.max(0, this.value + o * e));
    return this.value;
  }
};
