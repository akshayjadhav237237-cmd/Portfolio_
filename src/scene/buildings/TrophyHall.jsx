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
  ConeGeometry,
  CylinderGeometry,
  IcosahedronGeometry,
  Matrix4,
  OctahedronGeometry,
  Quaternion,
  Vector3,
} from "three";
import { dC, pC } from "../../models/props.js";
import { Nc, jc } from "./glow.js";
import { mergeParts, paint, roundedBox } from "../../three/geometry.js";
import { mulberry32 } from "../../three/random.js";
var Yp = {
  at: [0.705, 0, 0.06],
  length: 1.56,
  width: 0.84,
  net: 0.36,
};
var Xp = 0.62;
var Z = {
  x0: -1.46,
  x1: -0.36,
  z0: -0.78,
  z1: 0.06,
  wall: 0.72,
};
var Zp = 0.07;
var Qp = Zp * 2;
var $p = 0.42;
var em = (Z.x0 + Z.x1) / 2;
var tm = {
  at: [em, 0.56, Z.z1],
  w: 0.62,
  h: 0.36,
};
var nm = [
  {
    x: -0.2,
    paint: ["brass", "light"],
    ribbon: ["roof", "base"],
  },
  {
    x: 0,
    paint: ["snow", "base"],
    ribbon: ["teal", "base"],
  },
  {
    x: 0.2,
    paint: ["wood", "base"],
    ribbon: ["petal", "base"],
  },
];
var rm = tm.at[1] - 0.06;
function im() {
  let [e, , t] = Yp.at;
  let n = Yp.length;
  let r = Yp.width;
  let i = ["snow", "light"];
  return [
    paint(new BoxGeometry(n + 0.24, 0.04, r + 0.24), ["sand", "light"], {
      at: [e, 0.02, t],
    }),
    ...[-1, 1].map((a) =>
      paint(new BoxGeometry(n, 0.006, 0.025), i, {
        at: [e, 0.043, t + (a * r) / 2],
      }),
    ),
    ...[-1, 1].map((a) =>
      paint(new BoxGeometry(0.025, 0.006, r), i, {
        at: [e + (a * n) / 2, 0.043, t],
      }),
    ),
    ...[-1, 1].map((n) =>
      paint(new CylinderGeometry(0.022, 0.026, Yp.net + 0.06, 6), ["wood-dark", "base"], {
        at: [e, (Yp.net + 0.06) / 2 + 0.02, t + n * (r / 2 + 0.08)],
      }),
    ),
    paint(new BoxGeometry(0.012, 0.15, r + 0.14), ["iron", "base"], {
      at: [e, Yp.net - 0.08, t],
    }),
    paint(new BoxGeometry(0.02, 0.025, r + 0.16), i, {
      at: [e, Yp.net, t],
    }),
  ];
}
function am() {
  let e = Z.x1 - Z.x0;
  let t = ["stone", "light"];
  let [n, r, i] = tm.at;
  let a = Qp + Z.wall;
  return {
    body: [
      paint(new BoxGeometry(e + 0.22, Zp, $p - Z.z0 + 0.3), ["stone", "base"], {
        at: [em, Zp / 2, ($p + Z.z0) / 2 + 0.06],
      }),
      paint(new BoxGeometry(e + 0.1, Zp, $p - Z.z0 + 0.16), t, {
        at: [em, Zp * 1.5, ($p + Z.z0) / 2 + 0.04],
      }),
      paint(
        new BoxGeometry(e, Z.wall, Z.z1 - Z.z0),
        (e, { centroid }) => ["cream", centroid.y < 0.26 ? "base" : "light"],
        {
          at: [em, Qp + Z.wall / 2, (Z.z0 + Z.z1) / 2],
        },
      ),
      ...[0.16, 0.52, 0.88, 1.24].map((e) =>
        paint(new CylinderGeometry(0.05, 0.06, Z.wall, 6), t, {
          at: [Z.x0 - 0.12 + e * 1.02, Qp + Z.wall / 2, 0.37],
        }),
      ),
      paint(roundedBox(e + 0.16, 0.1, $p - Z.z0 + 0.1, 0.02), t, {
        at: [em, a + 0.05, ($p + Z.z0) / 2],
      }),
      paint(
        pC($p - Z.z0 + 0.12, e + 0.2, 0.3),
        (e, { normal }) => (Math.abs(normal.z) > 0.7 ? ["cream", "light"] : ["roof", "base"]),
        {
          at: [em, a + 0.1, ($p + Z.z0) / 2],
          rot: [0, Math.PI / 2, 0],
        },
      ),
      paint(new CylinderGeometry(0.05, 0.07, 0.04, 6), ["brass", "dark"], {
        at: [em, a + 0.43, 0.44],
      }),
      paint(new ConeGeometry(0.075, 0.13, 6), ["brass", "light"], {
        at: [em, a + 0.52, 0.44],
        rot: [Math.PI, 0, 0],
      }),
      ...[-1, 1].map((e) =>
        paint(new BoxGeometry(0.025, 0.07, 0.025), ["brass", "base"], {
          at: [em + e * 0.085, a + 0.53, 0.44],
        }),
      ),
      paint(new BoxGeometry(tm.w, tm.h, 0.02), ["sky-indigo", "base"], {
        at: [n, r, i + 0.005],
      }),
      ...[-1, 1].map((e) =>
        paint(new BoxGeometry(tm.w + 0.08, 0.04, 0.05), t, {
          at: [n, r + (e * (tm.h + 0.04)) / 2, i + 0.02],
        }),
      ),
      ...[-1, 1].map((e) =>
        paint(new BoxGeometry(0.04, tm.h, 0.05), t, {
          at: [n + (e * (tm.w + 0.04)) / 2, r, i + 0.02],
        }),
      ),
      ...nm.flatMap((e) => [
        paint(new CylinderGeometry(0.065, 0.065, 0.02, 8), e.paint, {
          at: [n + e.x, rm, i + 0.03],
          rot: [Math.PI / 2, 0, 0],
        }),
        paint(new BoxGeometry(0.05, 0.14, 0.01), e.ribbon, {
          at: [n + e.x, rm + 0.12, i + 0.022],
        }),
      ]),
    ],
    window: [-1, 1].map((e) =>
      paint(new BoxGeometry(0.06, 0.09, 0.06), ["lantern", "base"], {
        at: [n + e * (tm.w / 2 + 0.16), r + 0.12, i + 0.05],
      }),
    ),
  };
}
function om() {
  let e = am();
  return {
    body: mergeParts([...im(), ...e.body]),
    window: mergeParts(e.window),
    ball: paint(new IcosahedronGeometry(0.035, 0), ["sunflower", "light"]),
    glint: mergeParts([
      paint(new BoxGeometry(1, 0.12, 0.02), ["snow", "light"]),
      paint(new BoxGeometry(0.12, 1, 0.02), ["snow", "light"]),
      paint(new OctahedronGeometry(0.16), ["snow", "light"]),
    ]),
    lamp: {
      at: [tm.at[0], 0.5, 0.9199999999999999],
      radius: 1.2,
    },
  };
}
var sm = {
  hit: 1.25,
  reach: 0.42,
  apex: 0.88,
  hop: 0.07,
  hopTime: 0.32,
  spread: 0.22,
};
var cm = [Yp.at[0] - 0.46, Yp.at[0] + 0.46];
function lm(e) {
  let t = mulberry32(1000 + Math.max(0, Math.floor(e)));
  return Yp.at[2] + (t() * 2 - 1) * sm.spread;
}
var um = (e) => {
  let t = Math.min(1, Math.max(0, e));
  return t * t * (3 - t * 2);
};
function dm(e) {
  let t = Math.max(0, Math.floor(e / sm.hit));
  let n = Math.max(0, e / sm.hit - t);
  let r = t % 2;
  let i = 1 - r;
  let a = lm(t);
  let o = lm(t + 1);
  let s = cm[r] + (r === 0 ? 0.06 : -0.06);
  let c = cm[i] + (i === 0 ? 0.06 : -0.06);
  let l = sm.reach + (sm.apex - sm.reach) * 4 * n * (1 - n);
  return {
    ball: [s + (c - s) * n, l, a + (o - a) * n],
    players: [0, 1].map((n) => {
      let i = n === r ? t : t - 1;
      let a = i + 2;
      let o = i * sm.hit;
      let s = lm(i < 0 ? a : i);
      let c = s + (lm(a) - s) * um((e - o - 0.2) / (sm.hit * 2 - 0.5));
      let l = Math.min(Math.abs(e - o), Math.abs(e - a * sm.hit));
      return {
        z: c,
        hop: l < sm.hopTime / 2 ? sm.hop * Math.cos((l / sm.hopTime) * Math.PI) : 0,
        hitting: l < sm.hopTime / 2,
      };
    }),
  };
}
var fm = {
  every: 2.4,
  flash: 0.45,
};
function pm(e, t) {
  let n = (e + t * (fm.every / nm.length)) % fm.every;
  if (n < fm.flash) {
    return Math.sin((n / fm.flash) * Math.PI);
  } else {
    return 0;
  }
}
var mm = {
  ready: 0.35,
  hit: 2.7,
};
var hm = 0.15;
var gm = new Vector3(0, 0, 1);
export function TrophyHall({ look, rt, animate }) {
  let rRef = useRef(null);
  let iRef = useRef(null);
  let a = [useRef(null), useRef(null)];
  let o = [useRef(null), useRef(null)];
  let sRef = useRef(null);
  let c = useMemo(() => om(), []);
  let l = useMemo(() => [dC(["teal", "base"]), dC(["petal", "base"])], []);
  jc([c.body, c.window, c.ball, c.glint, ...l.flatMap((e) => [e.body, e.arm])]);
  Nc(rt, rRef, [c.lamp]);
  let u = useMemo(
    () => ({
      m: new Matrix4(),
      q: new Quaternion(),
      p: new Vector3(),
      s: new Vector3(),
    }),
    [],
  );
  let dRef = useRef({
    at: -1,
    shown: true,
  });
  useFrame(() => {
    let e = rt.pose.story;
    let r = animate ? rt.storyTime : 0;
    let c = dRef.current;
    if (e === c.shown && (!rt.storyOn || r === c.at) && c.at >= 0) {
      return;
    }
    c.shown = e;
    c.at = r;
    let l = dm(r);
    let f = rt.pose.figures;
    a.forEach((e, t) => {
      let r = e.current;
      if (!r) {
        return;
      }
      let i = l.players[t];
      r.visible = f > 0.001;
      r.position.set(cm[t], i.hop, i.z);
      r.scale.setScalar(Xp * Math.max(0.001, f));
      let a = o[t].current;
      if (a) {
        a.rotation.z = i.hitting || !animate ? mm.hit : mm.ready;
      }
    });
    if (iRef.current) {
      iRef.current.visible = e;
      iRef.current.position.set(...l.ball);
    }
    let p = sRef.current;
    if (p) {
      let { m, q, p: a, s: o } = u;
      nm.forEach((s, c) => {
        let l = e && animate ? pm(r, c) : 0;
        q.setFromAxisAngle(gm, 0.4 + r * 0.8);
        p.setMatrixAt(
          c,
          m.compose(
            a.set(tm.at[0] + s.x + 0.035, rm + 0.035, tm.at[2] + 0.05),
            q,
            o.setScalar(hm * l),
          ),
        );
      });
      p.instanceMatrix.needsUpdate = true;
    }
  });
  return (
    <group ref={rRef}>
      <mesh geometry={c.body} material={look.body} castShadow={true} receiveShadow={true} />
      <mesh geometry={c.window} material={look.window} />
      {l.map((t, n) => (
        <group ref={a[n]} rotation-y={n === 0 ? Math.PI / 2 : -Math.PI / 2} visible={false} key={n}>
          <mesh geometry={t.body} material={look.body} />
          <mesh
            ref={o[n]}
            geometry={t.arm}
            material={look.body}
            position={t.shoulder}
            rotation-z={mm.ready}
          />
        </group>
      ))}
      <mesh ref={iRef} geometry={c.ball} material={look.body} visible={false} />
      <instancedMesh ref={sRef} args={[c.glint, look.glow, nm.length]} frustumCulled={false} />
    </group>
  );
}
