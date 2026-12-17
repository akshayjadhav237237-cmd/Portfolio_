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
import { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef } from "react";
import { InstancedBufferAttribute, Matrix4, Quaternion, Vector3, Vector4 } from "three";
import { DC, EC, OC, TC, kC, xC } from "../models/props.js";
import { ROUTE } from "../planet/world.js";
import { Cu, Du, Eu, Su, wu } from "./Smoke.jsx";
import { Rr, zr } from "./TransitionVeil.jsx";
import { Xi } from "../state/debug.js";
import { useJourney } from "../state/journey.js";
import { Yy } from "../three/geometry.js";
import { aC, addGlowPoint } from "../three/glowPoints.js";
import { BS, GS, RS, zS } from "../three/materials.js";
import { hb, mb } from "../three/wind.js";
import { CARS, CAR_SCALE, ENGINE, Wt, j } from "../train/consist.js";
import { Ec, bc, pc, xc } from "../train/physics.js";
import { getRuntime, il, tl } from "../train/runtime.js";
export var lg = new Vector3(0, 1, 0);
export var ug = new Vector3(0, 0, 0);
var TrainSmoke = forwardRef(function (e, t) {
  let nRef = useRef(null);
  let r = useMemo(() => {
    let e = kC();
    e.setAttribute("instanceFade", new InstancedBufferAttribute(new Float32Array(Su.pool), 1));
    return e;
  }, []);
  useEffect(() => () => r.dispose(), [r]);
  let i = useMemo(() => new Du(), []);
  let a = useMemo(
    () => ({
      m: new Matrix4(),
      q: new Quaternion(),
      s: new Vector3(),
      axis: new Vector3(),
    }),
    [],
  );
  useImperativeHandle(
    t,
    () => ({
      update(e, t, o, s, c) {
        let l = nRef.current;
        if (!l) {
          return;
        }
        let u = mb();
        i.step(e, t, o, (e, t) => hb(e, u, t), s);
        let d = r.getAttribute("instanceFade");
        let { m: f, q, s: m, axis } = a;
        i.puffs.forEach((e, t) => {
          let n = e.age / e.life;
          let r = e.alive ? Su.size * Cu(n) * (0.8 + e.seed * 0.4) : 0;
          axis.copy(e.pos).normalize();
          q.setFromAxisAngle(axis, e.seed * 6.28 + e.age * (e.seed - 0.5));
          f.compose(e.pos, q, m.setScalar(r));
          l.setMatrixAt(t, f);
          d.setX(t, e.alive ? wu(n) * Eu(e.pos.distanceTo(c)) : 0);
        });
        l.instanceMatrix.needsUpdate = true;
        d.needsUpdate = true;
      },
    }),
    [i, r, a],
  );
  return <instancedMesh ref={nRef} args={[r, GS, Su.pool]} frustumCulled={false} renderOrder={2} />;
});
var TrainCar = forwardRef(function ({ built }, t) {
  return (
    <group ref={t} matrixAutoUpdate={false}>
      <mesh geometry={built.body} material={RS} castShadow={true} receiveShadow={true} />
      {built.glow && <mesh geometry={built.glow} material={zS} />}
      {built.window && <mesh geometry={built.window} material={BS} />}
    </group>
  );
});
var pg = CARS.reduce((e, t) => e + t.wheels.length * 2, 0);
var mg = 0.38;
var hg = 1.3;
export function Train({ animate }) {
  let t = useMemo(
    () => ({
      vehicles: [
        xC({
          wheels: false,
        }),
        TC(0, {
          wheels: false,
        }),
        TC(1, {
          wheels: false,
        }),
      ],
      wheel: EC(),
      rods: DC(),
      link: OC(),
    }),
    [],
  );
  useEffect(
    () => () => {
      for (let e of t.vehicles) {
        [e.body, e.glow, e.window].forEach((e) => e?.dispose());
      }
      [t.wheel, t.rods, t.link].forEach((e) => e.dispose());
    },
    [t],
  );
  let n = getRuntime();
  let rRef = useRef([]);
  let iRef = useRef(null);
  let aRef = useRef(null);
  let cRef = useRef(null);
  let lRef = useRef(null);
  let u = useThree((e) => e.invalidate);
  let dRef = useRef(true);
  let f = useCallback(() => {
    let t = useJourney.getState();
    if (t.cab || t.destination !== null || n.trips.kind !== null) {
      return;
    }
    let r = tl(t.currentStop);
    if (!(Math.abs(j(n.sim.motion.s, r, ROUTE.length)) < 0.01)) {
      if (animate) {
        n.trips.go(r);
      } else {
        n.trips.jumpTo(r);
        dRef.current = true;
      }
      u();
    }
  }, [n, animate, u]);
  useEffect(
    () =>
      useJourney.subscribe((t, r) => {
        if (t.cab !== r.cab) {
          if (t.destination !== null && t.destination === r.destination) {
            n.trips.retarget(il(t.destination, t.cab));
          } else if (t.destination === null) {
            f();
          }
        }
        let i = t.destination;
        if (i && i !== r.destination) {
          if (animate) {
            if (t.loop) {
              n.trips.crawl(il(i, t.cab));
            } else {
              n.trips.go(il(i, t.cab));
            }
          } else {
            zr(() => {
              n.trips.jumpTo(il(i, useJourney.getState().cab));
              let e = useJourney.getState();
              if (e.destination === i) {
                e.arrive(i);
              }
              if (e.loop) {
                e.stopLoop();
              }
              dRef.current = true;
            });
            u();
          }
        }
      }),
    [n, animate, u, f],
  );
  let p = useMemo(() => new Vector4(0, 0, 0, hg), []);
  useEffect(
    () =>
      addGlowPoint(p, {
        pinned: true,
      }),
    [p],
  );
  let m = useMemo(
    () => ({
      poses: CARS.map(() => new Matrix4()),
      m: new Matrix4(),
      local: new Matrix4(),
      spin: new Matrix4(),
      size: new Matrix4(),
      a: new Vector3(),
      b: new Vector3(),
      up: new Vector3(),
      stack: new Vector3(),
    }),
    [],
  );
  useFrame(({ gl, camera }, u) => {
    let { sim, grade, poser, trips } = n;
    if (animate && trips.update(u)) {
      let { destination, loop } = useJourney.getState();
      if (destination) {
        useJourney.getState().arrive(destination);
      }
      if (loop) {
        n.loop.arrived();
      }
      f();
    }
    let y = useJourney.getState();
    if (y.loop && y.destination === null && n.loop.tick(u, y.card !== null)) {
      y.loopLeg();
    }
    Rr(trips.screen.fade);
    let { poses, m: ee, local, spin, size, a: re, b, up, stack } = m;
    let C = sim.motion.v;
    CARS.forEach((t, n) => {
      let i = sim.vehicleS(n);
      let a = {
        s: i,
        roll: sim.rolls[n],
        grade: Ec(grade, ROUTE.spacing, i),
        bob: animate ? xc(i, C, n * 1.7, sim.motion.cruise, pc.bob) : 0,
      };
      poser.pose(a, poses[n]);
      let o = rRef.current[n];
      if (o) {
        if (n === 0) {
          poser.pose(
            {
              ...a,
              squash: sim.squash,
            },
            o.matrix,
          );
        } else {
          o.matrix.copy(poses[n]);
        }
        o.matrixWorldNeedsUpdate = true;
      }
    });
    let w = 0;
    CARS.forEach((e, t) => {
      let n = sim.vehicleS(t);
      for (let r of e.wheels) {
        spin.makeRotationZ(bc(n, r.r));
        size.makeScale(r.r, r.r, 1);
        for (let e of [-1, 1]) {
          local
            .makeTranslation(r.x, r.r, e * Wt)
            .multiply(spin)
            .multiply(size);
          iRef.current?.setMatrixAt(w++, ee.multiplyMatrices(poses[t], local));
        }
      }
    });
    if (iRef.current) {
      iRef.current.instanceMatrix.needsUpdate = true;
    }
    if (cRef.current) {
      let e = ENGINE.drivingRadius;
      let t = bc(sim.vehicleS(0), e);
      local.makeTranslation(ENGINE.crank * e * Math.cos(t), e + ENGINE.crank * e * Math.sin(t), 0);
      cRef.current.matrix.multiplyMatrices(poses[0], local);
      cRef.current.matrixWorldNeedsUpdate = true;
    }
    for (let e = 1; e < CARS.length; e++) {
      re.set(-CARS[e - 1].rear, mg, 0).applyMatrix4(poses[e - 1]);
      b.set(CARS[e].front, mg, 0).applyMatrix4(poses[e]);
      up.set(0, 1, 0).transformDirection(poses[e]);
      aRef.current?.setMatrixAt(
        e - 1,
        Yy(re, b, up).multiply(size.makeScale(1, CAR_SCALE, CAR_SCALE)),
      );
    }
    if (aRef.current) {
      aRef.current.instanceMatrix.needsUpdate = true;
    }
    let oe = re.set(...ENGINE.headlamp).applyMatrix4(poses[0]);
    p.set(oe.x, oe.y, oe.z, hg);
    aC();
    stack.set(...ENGINE.stack).applyMatrix4(poses[0]);
    lRef.current?.update(Math.min(u, 0.1), stack, C, animate, camera.position);
    Xi.s = sim.motion.s;
    Xi.v = C;
    if (sim.active || dRef.current) {
      gl.shadowMap.needsUpdate = true;
    }
    dRef.current = false;
  }, -2);
  return (
    <group>
      {t.vehicles.map((e, t) => (
        <TrainCar
          built={e}
          ref={(e) => {
            rRef.current[t] = e;
          }}
          key={t}
        />
      ))}
      <mesh ref={cRef} geometry={t.rods} material={RS} matrixAutoUpdate={false} castShadow={true} />
      <instancedMesh
        ref={iRef}
        args={[t.wheel, RS, pg]}
        frustumCulled={false}
        castShadow={true}
        receiveShadow={true}
      />
      <instancedMesh
        ref={aRef}
        args={[t.link, RS, CARS.length - 1]}
        frustumCulled={false}
        castShadow={true}
      />
      {animate && <TrainSmoke ref={lRef} />}
    </group>
  );
}
