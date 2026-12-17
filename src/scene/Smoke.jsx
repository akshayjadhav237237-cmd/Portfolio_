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
import { Fragment } from "react/jsx-runtime";
import { InstancedBufferAttribute, Matrix4, Quaternion, Vector3 } from "three";
import { kC } from "../models/props.js";
import { jc } from "./buildings/glow.js";
import { GS } from "../three/materials.js";
import { hb, mb } from "../three/wind.js";
export var Su = {
  pool: 60,
  idleRate: 1.5,
  perSpeed: 1.8,
  life: [1.5, 2.3],
  rise: 1.3,
  drag: 1.1,
  drift: 0.9,
  spread: 0.25,
  size: 0.2,
  grow: [0.3, 1.2],
  opacity: 0.85,
  fadeFrom: 0.35,
};
export function Cu(e) {
  let t = 1 - (1 - Math.min(1, Math.max(0, e))) ** 2;
  return Su.grow[0] + (Su.grow[1] - Su.grow[0]) * t;
}
export function wu(e) {
  let t = (Math.min(1, Math.max(0, e)) - Su.fadeFrom) / (1 - Su.fadeFrom);
  return Su.opacity * (1 - Math.min(1, Math.max(0, t)));
}
var Tu = {
  from: 3.2,
  to: 1.4,
};
export function Eu(e) {
  return Math.min(1, Math.max(0, (e - Tu.to) / (Tu.from - Tu.to)));
}
export var Du = class e {
  puffs;
  due = 0;
  next = 0;
  push = new Vector3();
  up = new Vector3();
  random;
  cfg;
  constructor(e = Math.random, t = Su) {
    this.random = e;
    this.cfg = t;
    this.puffs = Array.from(
      {
        length: t.pool,
      },
      () => ({
        alive: false,
        age: 0,
        life: 1,
        pos: new Vector3(),
        vel: new Vector3(),
        seed: 0,
      }),
    );
  }
  static rate(e, t = Su) {
    return t.idleRate + t.perSpeed * Math.abs(e);
  }
  get alive() {
    return this.puffs.reduce((e, t) => e + +!!t.alive, 0);
  }
  step(t, n, r, i, a = true) {
    for (let e of this.puffs) {
      if (e.alive) {
        e.age += t;
        if (e.age >= e.life) {
          e.alive = false;
        } else {
          this.up.copy(e.pos).normalize();
          i(e.pos, this.push);
          e.vel
            .multiplyScalar(Math.exp(-this.cfg.drag * t))
            .addScaledVector(this.push, this.cfg.drift * t * 2);
          e.vel.addScaledVector(this.up, this.cfg.rise * 0.35 * t);
          e.pos.addScaledVector(e.vel, t);
        }
      }
    }
    if (!a) {
      this.due = 0;
    } else {
      for (this.due += e.rate(r, this.cfg) * t; this.due >= 1;) {
        --this.due;
        this.spawn(n);
      }
    }
  }
  spawn(e) {
    let t = this.puffs[this.next];
    this.next = (this.next + 1) % this.puffs.length;
    let n = this.random;
    this.up.copy(e).normalize();
    t.alive = true;
    t.age = 0;
    let { life, rise, spread } = this.cfg;
    t.life = life[0] + (life[1] - life[0]) * n();
    t.seed = n();
    t.pos.copy(e);
    t.vel
      .copy(this.up)
      .multiplyScalar(rise)
      .add(new Vector3(n() - 0.5, n() - 0.5, n() - 0.5).multiplyScalar(spread));
  }
};
var Ou = {
  pool: 12,
  idleRate: 1.5,
  perSpeed: 0,
  life: [1.9, 2.7],
  rise: 0.55,
  drag: 1,
  drift: 0.5,
  spread: 0.08,
  size: 0.12,
};
export function Smoke({ rt, at, animate }) {
  let rRef = useRef(null);
  let iRef = useRef(null);
  let a = useMemo(() => {
    let e = kC();
    e.setAttribute("instanceFade", new InstancedBufferAttribute(new Float32Array(Ou.pool), 1));
    return e;
  }, []);
  jc([a]);
  let o = useMemo(() => new Du(Math.random, Ou), []);
  let s = useMemo(
    () => ({
      m: new Matrix4(),
      q: new Quaternion(),
      s: new Vector3(),
      axis: new Vector3(),
      stack: new Vector3(),
    }),
    [],
  );
  useFrame(({ camera }, c) => {
    let l = iRef.current;
    let u = rRef.current;
    if (!l || !u) {
      return;
    }
    let d = animate && rt.pose.smoke && rt.storyOn;
    if (!d && o.alive === 0) {
      l.visible = false;
      return;
    }
    l.visible = true;
    let { m: f, q, s: m, axis, stack } = s;
    u.getWorldPosition(stack);
    let _ = mb();
    o.step(Math.min(c, 0.1), stack, 0, (e, t) => hb(e, _, t), d);
    let v = a.getAttribute("instanceFade");
    o.puffs.forEach((e, n) => {
      let r = e.age / e.life;
      let i = e.alive ? Ou.size * Cu(r) * (0.8 + e.seed * 0.4) : 0;
      axis.copy(e.pos).normalize();
      q.setFromAxisAngle(axis, e.seed * 6.28 + e.age * (e.seed - 0.5));
      l.setMatrixAt(n, f.compose(e.pos, q, m.setScalar(i)));
      v.setX(n, e.alive ? wu(r) * Eu(e.pos.distanceTo(camera.position)) : 0);
    });
    l.instanceMatrix.needsUpdate = true;
    v.needsUpdate = true;
  });
  return (
    <Fragment>
      <group ref={rRef} position={at} />
      <instancedMesh
        ref={iRef}
        args={[a, GS, Ou.pool]}
        frustumCulled={false}
        matrixAutoUpdate={false}
        matrixWorldAutoUpdate={false}
        renderOrder={2}
        visible={false}
      />
    </Fragment>
  );
}
