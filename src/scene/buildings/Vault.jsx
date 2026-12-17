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
import {
  BoxGeometry,
  CylinderGeometry,
  LatheGeometry,
  MeshBasicMaterial,
  OctahedronGeometry,
  Vector2,
} from "three";
import { Mc, Nc, jc } from "./glow.js";
import { mergeParts, paint, swatchColour } from "../../three/geometry.js";
import { _l } from "../../train/runtime.js";
var vm = 0.14;
var ym = {
  r: 0.72,
  h: 1.1,
};
var bm = vm + ym.h;
var xm = ym.r * Math.cos(Math.PI / 12);
var Sm = {
  at: [0, 0.68, xm + 0.1],
  r: 0.36,
  depth: 0.12,
};
var Cm = [Sm.r + 0.04, Sm.at[1], Sm.at[2]];
var wm = {
  length: 1.5,
  far: 0.85,
  tilt: 0.32,
  opacity: 0.2,
};
function Tm() {
  let e = new CylinderGeometry(wm.far, Sm.r, wm.length, 12, 1, true);
  e.translate(0, wm.length / 2, 0);
  e.rotateX(Math.PI / 2 + wm.tilt);
  return e;
}
function Em() {
  let e = [0, Math.PI / 12, 0];
  return [
    paint(
      new CylinderGeometry(0.88, 0.9, vm, 12),
      (e, { normal }) => (normal.y > 0.7 ? ["stone", "light"] : ["stone", "dark"]),
      {
        at: [0, vm / 2, 0],
        rot: e,
      },
    ),
    paint(
      new CylinderGeometry(ym.r, ym.r + 0.02, ym.h, 12, 4),
      (e, { centroid, normal }) =>
        Math.abs(normal.y) > 0.7
          ? ["stone", "base"]
          : ["stone", Math.floor((centroid.y - vm) / (ym.h / 4)) % 2 ? "base" : "light"],
      {
        at: [0, vm + ym.h / 2, 0],
        rot: e,
      },
    ),
    paint(new CylinderGeometry(ym.r + 0.03, ym.r + 0.03, 0.07, 12), ["brass", "base"], {
      at: [0, bm + 0.02, 0],
      rot: e,
    }),
    paint(new CylinderGeometry(0.26, ym.r + 0.04, 0.42, 12), ["stone", "light"], {
      at: [0, bm + 0.26, 0],
      rot: e,
    }),
    paint(new CylinderGeometry(0.28, 0.28, 0.05, 12), ["brass", "base"], {
      at: [0, bm + 0.49, 0],
      rot: e,
    }),
    paint(new OctahedronGeometry(0.09), ["brass", "light"], {
      at: [0, bm + 0.6, 0],
    }),
  ];
}
function Dm() {
  let [e, t, n] = Sm.at;
  let r = Sm.r + 0.02;
  let i = Sm.r + 0.13;
  let a = xm - 0.06;
  let o = n + Sm.depth / 2 + 0.03;
  let s = [
    new Vector2(r, a),
    new Vector2(i, a),
    new Vector2(i, o),
    new Vector2(r, o),
    new Vector2(r, a),
  ];
  return [
    paint(
      new LatheGeometry(s, 16),
      (e, { normal }) => (normal.z > 0.7 ? ["stone", "light"] : ["stone", "dark"]),
      {
        at: [e, t, 0],
        rot: [Math.PI / 2, 0, 0],
      },
    ),
    paint(new CylinderGeometry(r + 0.015, r + 0.015, 0.02, 16, 1, true), ["brass", "base"], {
      at: [e, t, o - 0.01],
      rot: [Math.PI / 2, 0, 0],
    }),
    paint(new BoxGeometry(0.1, 0.34, 0.14), ["iron", "base"], {
      at: [Cm[0] + 0.03, t, n],
    }),
  ];
}
function Om() {
  let e = ["brass", "base"];
  let t = Sm.depth / 2;
  let n = [
    paint(
      new CylinderGeometry(Sm.r, Sm.r, Sm.depth, 16),
      (e, { normal }) => (normal.z > 0.7 ? ["stone", "light"] : ["stone", "base"]),
      {
        rot: [Math.PI / 2, 0, 0],
      },
    ),
    paint(new CylinderGeometry(0.07, 0.07, 0.06, 8), e, {
      at: [0, 0, t + 0.06],
      rot: [Math.PI / 2, 0, 0],
    }),
  ];
  for (let r = 0; r < 8; r++) {
    let i = (r * Math.PI) / 4;
    let a = Sm.r - 0.05;
    n.push(
      paint(new BoxGeometry(0.035, 0.035, 0.03), ["iron", "base"], {
        at: [Math.cos(i) * a, Math.sin(i) * a, t + 0.01],
      }),
    );
    let o = 0.2;
    let s = o * 2 * Math.sin(Math.PI / 8);
    n.push(
      paint(new BoxGeometry(s + 0.02, 0.03, 0.03), e, {
        at: [
          Math.cos(i + Math.PI / 8) * o * Math.cos(Math.PI / 8),
          Math.sin(i + Math.PI / 8) * o * Math.cos(Math.PI / 8),
          t + 0.09,
        ],
        rot: [0, 0, i + Math.PI / 8 + Math.PI / 2],
      }),
    );
    if (r % 2 == 0) {
      n.push(
        paint(new BoxGeometry(o, 0.025, 0.025), e, {
          at: [(Math.cos(i) * o) / 2, (Math.sin(i) * o) / 2, t + 0.09],
          rot: [0, 0, i],
        }),
      );
    }
  }
  return mergeParts(n);
}
function km() {
  let [e, t] = Sm.at;
  return {
    body: mergeParts([...Em(), ...Dm()]),
    door: Om(),
    inner: paint(new CylinderGeometry(Sm.r + 0.02, Sm.r + 0.02, 0.02, 16), ["lantern", "light"], {
      at: [e, t, xm + 0.01],
      rot: [Math.PI / 2, 0, 0],
    }),
    lamp: {
      at: [0, 0.35, xm + 0.9],
      radius: 2,
    },
  };
}
var Am = {
  unscrew: 0.95,
  swing: 0.9,
  close: 1.2,
  turns: 1.25,
  push: 0.16,
  swingDeg: 105,
};
var jm = (e) => {
  let t = Math.min(1, Math.max(0, e));
  return t * t * (3 - t * 2);
};
function Mm(e) {
  let t = Am.unscrew / (Am.unscrew + Am.swing);
  let n = jm(e / t);
  let r = jm((e - t) / (1 - t));
  return {
    spin: n * Am.turns * Math.PI * 2,
    push: n * Am.push,
    swing: r * ((Am.swingDeg * Math.PI) / 180),
    spill: jm((e - t * 0.8) / (1 - t * 0.8)),
  };
}
export function Vault({ look, rt, animate }) {
  let rRef = useRef(null);
  let iRef = useRef(null);
  let aRef = useRef(null);
  let oRef = useRef(null);
  let s = useMemo(() => km(), []);
  let c = useMemo(() => Tm(), []);
  let l = useMemo(
    () =>
      new MeshBasicMaterial({
        color: swatchColour("lantern", "light"),
        transparent: true,
        opacity: 0,
        blending: 2,
        depthWrite: false,
        side: 2,
      }),
    [],
  );
  jc([s.body, s.door, s.inner, c, l]);
  let [u] = Nc(rt, rRef, [s.lamp]);
  let fRef = useRef(new _l());
  useFrame((e, r) => {
    let s = rt.present && rt.pose.story;
    let c = Mm(fRef.current.step(Math.min(r, 0.1), s, Am.unscrew + Am.swing, Am.close, !animate));
    if (iRef.current) {
      iRef.current.rotation.y = c.swing;
    }
    if (aRef.current) {
      aRef.current.position.z = c.push;
      aRef.current.rotation.z = c.spin;
    }
    Mc(u, c.spill);
    let l = oRef.current;
    if (l) {
      let e = wm.opacity * c.spill * rt.pose.lights;
      l.material.opacity = e;
      l.visible = e > 0.005;
    }
  });
  let [p, m, h] = Sm.at;
  return (
    <group ref={rRef}>
      <mesh geometry={s.body} material={look.body} castShadow={true} receiveShadow={true} />
      <mesh geometry={s.inner} material={look.glow} />
      <group ref={iRef} position={Cm}>
        <group position={[p - Cm[0], m - Cm[1], h - Cm[2]]}>
          <mesh ref={aRef} geometry={s.door} material={look.body} receiveShadow={true} />
        </group>
      </group>
      <mesh
        ref={oRef}
        geometry={c}
        material={l}
        position={[p, m, h - Sm.depth / 2]}
        visible={false}
        renderOrder={3}
      />
    </group>
  );
}
