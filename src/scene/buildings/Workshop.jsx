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
import { useLayoutEffect, useMemo, useRef } from "react";
import {
  BoxGeometry,
  CatmullRomCurve3,
  Color,
  CylinderGeometry,
  Matrix4,
  OctahedronGeometry,
  Quaternion,
  Vector3,
} from "three";
import { hC, mC, pC } from "../../models/props.js";
import { Nc, jc } from "./glow.js";
import { convexHull, mergeParts, paint, roundedBox, swatchColour } from "../../three/geometry.js";
import { tb } from "../../three/random.js";
var vp = 0.06;
var Y = {
  pivot: [0.42, 0.86, 0.32],
  head: 0.5,
  tail: 0.34,
  crank: [0.78, 0.34, 0.32],
  crankRadius: 0.13,
  nod: 0.22,
  period: 2.6,
};
var yp = [Y.pivot[0] - Y.head - 0.02, vp, Y.pivot[2]];
var X = {
  x0: -0.98,
  x1: -0.08,
  z0: -0.86,
  z1: -0.08,
  wall: 0.78,
};
var bp = X.z1;
var xp = (X.x0 + X.x1) / 2;
var Sp = {
  at: [xp - 0.12, 0.5, bp],
  w: 0.44,
  h: 0.3,
  spines: 10,
};
var Cp = {
  at: [-0.22, 0.86, 0.36],
  w: 0.62,
  h: 0.4,
};
var wp = new CatmullRomCurve3([
  new Vector3(yp[0], 0.16, yp[2] - 0.05),
  new Vector3(yp[0] - 0.12, 0.12, yp[2] - 0.3),
  new Vector3(X.x1 + 0.24, 0.12, -0.3),
  new Vector3(X.x1 + 0.02, 0.18, -0.44),
]);
function Tp() {
  return [
    paint(new BoxGeometry(1.05, vp, 0.95), ["soil", "light"], {
      at: [0.45, vp / 2, 0.38],
    }),
    paint(new BoxGeometry(1, vp * 0.8, 1), ["stone", "light"], {
      at: [xp, vp * 0.4, X.z0 + 0.5],
    }),
    paint(new BoxGeometry(0.34, vp * 0.8, 0.5), ["stone", "base"], {
      at: [xp, vp * 0.4, 0.17],
    }),
  ];
}
function Ep() {
  let e = ["iron", "base"];
  let [t, n, r] = Y.pivot;
  let [i, a, o] = Y.crank;
  let s = [
    paint(new BoxGeometry(0.86, 0.07, 0.3), ["iron", "dark"], {
      at: [0.5, 0.095, r],
    }),
    paint(roundedBox(0.2, 0.2, 0.2, 0.03), ["roof", "dark"], {
      at: [i, a - 0.06, o],
    }),
    paint(new BoxGeometry(0.06, 0.06, 0.06), ["brass", "base"], {
      at: [t, n, r],
    }),
    paint(new CylinderGeometry(0.06, 0.07, 0.22, 6), e, {
      at: [yp[0], 0.16999999999999998, yp[2]],
    }),
    paint(new BoxGeometry(0.2, 0.05, 0.05), e, {
      at: [yp[0], 0.22, yp[2]],
    }),
    ...[-1, 1].map((e) =>
      paint(new CylinderGeometry(0.04, 0.04, 0.015, 6), ["brass", "base"], {
        at: [yp[0] + e * 0.1, 0.22, yp[2]],
        rot: [0, 0, Math.PI / 2],
      }),
    ),
    paint(new CylinderGeometry(0.17, 0.17, 0.42, 8), ["stone", "light"], {
      at: [0.82, 0.27, -0.32],
    }),
    paint(new CylinderGeometry(0.18, 0.18, 0.04, 8), ["roof", "base"], {
      at: [0.82, 0.5, -0.32],
    }),
  ];
  for (let i of [-1, 1]) {
    for (let a of [-0.16, 0.14]) {
      s.push(
        mC(
          new Vector3(t + a, 0.13, r + i * 0.13),
          new Vector3(t, n - 0.02, r + i * 0.035),
          0.035,
          e,
        ),
      );
    }
  }
  return s;
}
function Dp() {
  let e = X.x1 - X.x0;
  let t = X.z1 - X.z0;
  let n = (X.z0 + X.z1) / 2;
  let [r, i, a] = Sp.at;
  let o = X.x1 - 0.2;
  let s = ["iron", "base"];
  return {
    body: [
      paint(new BoxGeometry(e + 0.06, 0.08, t + 0.06), ["stone", "base"], {
        at: [xp, 0.04, n],
      }),
      paint(
        new BoxGeometry(e, X.wall, t),
        (e, { centroid }) => ["cream", centroid.y > 0.55 ? "light" : "base"],
        {
          at: [xp, X.wall / 2 + 0.04, n],
        },
      ),
      ...[X.x0, X.x1].map((e) =>
        paint(new BoxGeometry(0.08, X.wall, 0.08), ["stone", "light"], {
          at: [e, X.wall / 2 + 0.04, bp],
        }),
      ),
      paint(new BoxGeometry(e + 0.12, 0.06, t + 0.12), ["stone", "light"], {
        at: [xp, X.wall + 0.07, n],
      }),
      paint(
        pC(e + 0.14, t + 0.2, 0.4),
        (e, { normal }) => (Math.abs(normal.x) > 0.7 ? ["stone", "light"] : ["iron", "light"]),
        {
          at: [xp, X.wall + 0.1, n],
        },
      ),
      paint(new BoxGeometry(Sp.w, Sp.h, 0.02), ["wood-dark", "dark"], {
        at: [r, i, a + 0.005],
      }),
      ...[-1, 1].map((e) =>
        paint(new BoxGeometry(Sp.w + 0.08, 0.04, 0.05), ["wood-dark", "base"], {
          at: [r, i + (e * (Sp.h + 0.04)) / 2, a + 0.02],
        }),
      ),
      ...[-1, 1].map((e) =>
        paint(new BoxGeometry(0.04, Sp.h, 0.05), ["wood-dark", "base"], {
          at: [r + (e * (Sp.w + 0.04)) / 2, i, a + 0.02],
        }),
      ),
      paint(new BoxGeometry(Sp.w, 0.025, 0.04), ["wood", "base"], {
        at: [r, i - 0.1, a + 0.02],
      }),
      paint(new BoxGeometry(0.22, 0.42, 0.03), ["wood-dark", "base"], {
        at: [o, 0.29, bp + 0.01],
      }),
      paint(new BoxGeometry(0.3, 0.05, 0.12), ["stone", "light"], {
        at: [o, 0.06, bp + 0.06],
      }),
      paint(new BoxGeometry(0.03, 0.03, 0.1), s, {
        at: [o + 0.17, 0.58, bp + 0.05],
      }),
      paint(new OctahedronGeometry(0.03), ["brass", "base"], {
        at: [o + 0.17, 0.66, bp + 0.09],
      }),
    ],
    window: [
      paint(new BoxGeometry(0.06, 0.08, 0.06), ["lantern", "base"], {
        at: [o + 0.17, 0.6, bp + 0.09],
      }),
    ],
  };
}
function Op() {
  let [e, t, n] = Cp.at;
  let r = ["wood-dark", "base"];
  return [
    ...[-1, 1].map((i) =>
      paint(new BoxGeometry(0.05, t, 0.05), r, {
        at: [e + i * (Cp.w / 2 - 0.04), t / 2, n - 0.03],
      }),
    ),
    paint(roundedBox(Cp.w + 0.06, Cp.h + 0.06, 0.05, 0.015), r, {
      at: [e, t, n - 0.03],
    }),
    paint(new BoxGeometry(Cp.w - 0.02, Cp.h - 0.02, 0.01), ["sky-indigo", "base"], {
      at: [e, t, n],
    }),
  ];
}
function kp() {
  let e = Dp();
  let t = ["iron", "base"];
  let n = mergeParts([
    paint(new BoxGeometry(Y.head + Y.tail + 0.06, 0.07, 0.06), ["roof", "base"], {
      at: [(Y.tail - Y.head) / 2, 0, 0],
    }),
    paint(
      convexHull([
        new Vector3(-Y.head + 0.02, 0.1, -0.05),
        new Vector3(-Y.head + 0.02, -0.18, -0.05),
        new Vector3(-Y.head - 0.09, 0.05, -0.05),
        new Vector3(-Y.head - 0.1, -0.08, -0.05),
        new Vector3(-Y.head + 0.02, 0.1, 0.05),
        new Vector3(-Y.head + 0.02, -0.18, 0.05),
        new Vector3(-Y.head - 0.09, 0.05, 0.05),
        new Vector3(-Y.head - 0.1, -0.08, 0.05),
      ]),
      ["roof", "dark"],
    ),
    paint(new BoxGeometry(0.05, 0.05, 0.2), t, {
      at: [Y.tail, -0.03, 0],
    }),
  ]);
  let r = mergeParts([
    paint(new BoxGeometry(0.05, Y.crankRadius + 0.1, 0.04), t, {
      at: [0, -(Y.crankRadius - 0.1) / 2 - 0.05, 0.12],
    }),
    paint(roundedBox(0.16, 0.1, 0.06, 0.02), ["iron", "dark"], {
      at: [0, -Y.crankRadius - 0.02, 0.12],
    }),
    paint(new BoxGeometry(0.05, Y.crankRadius + 0.1, 0.04), t, {
      at: [0, -(Y.crankRadius - 0.1) / 2 - 0.05, -0.12],
    }),
    paint(roundedBox(0.16, 0.1, 0.06, 0.02), ["iron", "dark"], {
      at: [0, -Y.crankRadius - 0.02, -0.12],
    }),
  ]);
  return {
    body: mergeParts([
      ...Tp(),
      ...Ep(),
      ...e.body,
      ...Op(),
      hC(wp, 0.025, ["iron", "light"], 10, 4),
      paint(tb(41, [0.13, 0.08, 0.11]), ["stone", "base"], {
        at: [0.92, 0.09, 0.68],
      }),
    ]),
    window: mergeParts(e.window),
    beam: n,
    crank: r,
    rod: paint(new BoxGeometry(0.025, 1, 0.025), t, {
      at: [0, 0.5, 0],
    }),
    spark: paint(new BoxGeometry(1, 1, 1), ["snow", "light"]),
    lamp: {
      at: [X.x1 - 0.03, 0.55, bp + 0.4],
      radius: 1.1,
    },
  };
}
function Ap(e) {
  let t = (e / Y.period) * Math.PI * 2;
  return {
    nod: Y.nod * Math.sin(t),
    crank: t,
  };
}
var jp = {
  cycle: 10,
  spines: [0.4, 4.2],
  wave: [3.6, 5.6],
  bars: [5.4, 7],
  fade: 0.6,
  hold: 8,
};
var Mp = {
  count: 5,
  travel: 2.2,
  size: 0.05,
};
function Np(e, t) {
  let n = (e / Mp.travel + t / Mp.count) % 1;
  return {
    u: Math.min(1, n / 0.92),
    scale: n < 0.92 ? 1 : 1 - (n - 0.92) / 0.08,
  };
}
var Pp = (e, [t, n]) => Math.min(1, Math.max(0, (e - t) / (n - t)));
function Fp(e) {
  let t = ((e % jp.cycle) + jp.cycle) % jp.cycle;
  let n = Math.min(1, (jp.cycle - t) / jp.fade);
  return {
    spines: Pp(t, jp.spines) * Sp.spines,
    wave: Pp(t, jp.wave),
    bars: Pp(t, jp.bars),
    fade: n,
  };
}
function Ip(e) {
  let t = e / 10;
  return [
    t - 0.5,
    0.1 + Math.sin(t * Math.PI * 4 - 0.6) * 0.22 * (0.75 + Math.cos(t * Math.PI) * 0.25),
  ];
}
var Lp = [0.45, 0.7, 0.55, 0.9, 0.65, 0.8];
var Rp = [
  ["lantern", "base"],
  ["teal", "light"],
  ["petal", "base"],
  ["sunflower", "base"],
  ["cream", "light"],
  ["roof", "light"],
];
var zp = Mp.count;
var Bp = zp + Sp.spines;
var Vp = Bp + 11 - 1;
var Hp = Vp + Lp.length;
var Up = 0.22;
var Wp = new Vector3(0, 1, 0);
var Gp = new Vector3(0, 0, 1);
export function Workshop({ look, rt, animate }) {
  let rRef = useRef(null);
  let iRef = useRef(null);
  let aRef = useRef(null);
  let oRef = useRef(null);
  let sRef = useRef(null);
  let cRef = useRef(null);
  let l = useMemo(() => kp(), []);
  jc([l.body, l.window, l.beam, l.crank, l.rod, l.spark]);
  Nc(rt, rRef, [l.lamp]);
  let u = useMemo(
    () => ({
      m: new Matrix4(),
      q: new Quaternion(),
      p: new Vector3(),
      a: new Vector3(),
      b: new Vector3(),
      s: new Vector3(),
      c: new Color(),
      lit: new Color(),
    }),
    [],
  );
  let fRef = useRef({
    shown: true,
    at: -1,
  });
  let p = (e) => {
    let { nod, crank } = Ap(e);
    let [r, c, l] = Y.pivot;
    let [d, f, p] = Y.crank;
    if (iRef.current) {
      iRef.current.rotation.z = -nod;
    }
    if (aRef.current) {
      aRef.current.rotation.z = -crank;
    }
    let { a, b, q } = u;
    let _ = (e) => {
      if (!e) {
        return;
      }
      let t = b.clone().sub(a);
      e.position.copy(a);
      e.quaternion.copy(q.setFromUnitVectors(Wp, t.clone().normalize()));
      e.scale.set(1, t.length(), 1);
    };
    a.set(
      d + Math.sin(crank) * Y.crankRadius * 0.8,
      f - Math.cos(crank) * Y.crankRadius * 0.8,
      p + 0.16,
    );
    b.set(r + Math.cos(nod) * Y.tail, c - Math.sin(nod) * Y.tail - 0.03, l + 0.16);
    _(oRef.current);
    let v = r - Math.cos(nod) * (Y.head + 0.05);
    let y = c + Math.sin(nod) * (Y.head + 0.05) - 0.14;
    a.set(v, 0.25, l);
    b.set(v, Math.max(0.3, y), l);
    _(sRef.current);
  };
  let m = (e, t, n) => {
    let { m: r, q, p: a, s: o, c: s, lit } = u;
    q.identity();
    let l = Fp(t);
    let f = (t) => e.setMatrixAt(t, r.compose(a.set(0, 0, 0), q, o.setScalar(0)));
    for (let s = 0; s < Mp.count; s++) {
      if (!n) {
        f(s);
        continue;
      }
      let c = Np(t, s);
      wp.getPoint(c.u, a);
      a.setY(a.y + 0.035);
      e.setMatrixAt(s, r.compose(a, q, o.setScalar(Mp.size * c.scale)));
    }
    let [p, m, h] = Sp.at;
    for (let t = 0; t < Sp.spines; t++) {
      let u = 0.13 + ((t * 37) % 5) * 0.012;
      let f = p - Sp.w / 2 + 0.035 + t * ((Sp.w - 0.07) / (Sp.spines - 1));
      e.setMatrixAt(
        zp + t,
        r.compose(a.set(f, m - 0.0875 + u / 2, h + 0.02), q, o.set(0.032, u, 0.03)),
      );
      let [g, _] = Rp[(t * 5) % Rp.length];
      swatchColour(g, _, lit);
      let v = n ? Math.min(1, Math.max(0, l.spines - t)) * l.fade : 0;
      e.setColorAt(zp + t, s.copy(lit).multiplyScalar(Up + v * 0.78));
    }
    let [g, _, v] = Cp.at;
    let y = Cp.w * 0.82;
    let b = Cp.h * 0.82;
    for (let t = 0; t < 10; t++) {
      let [s, c] = Ip(t);
      let [u, d] = Ip(t + 1);
      let p = n ? Math.min(1, Math.max(0, l.wave * 10 - t)) * l.fade : 0;
      if (p <= 0) {
        f(Bp + t);
        continue;
      }
      let m = g + s * y;
      let h = _ + c * b;
      let ee = (u - s) * y * p;
      let te = (d - c) * b * p;
      let ne = Math.hypot(ee, te);
      q.setFromAxisAngle(Gp, Math.atan2(te, ee));
      e.setMatrixAt(
        Bp + t,
        r.compose(a.set(m + ee / 2, h + te / 2, v + 0.012), q, o.set(ne + 0.012, 0.016, 0.01)),
      );
      q.identity();
    }
    let ee = _ - b / 2;
    Lp.forEach((t, s) => {
      let c = n ? t * b * 0.42 * l.bars * l.fade : 0;
      if (c <= 0.002) {
        f(Vp + s);
        return;
      }
      let u = g - y / 2 + (s + 0.5) * (y / Lp.length);
      e.setMatrixAt(
        Vp + s,
        r.compose(a.set(u, ee + c / 2, v + 0.012), q, o.set(y / Lp.length - 0.03, c, 0.01)),
      );
    });
    e.instanceMatrix.needsUpdate = true;
    e.instanceColor.needsUpdate = true;
  };
  useLayoutEffect(() => {
    let e = cRef.current;
    if (!e) {
      return;
    }
    let r = new Color();
    for (let t = 0; t < Mp.count; t++) {
      e.setColorAt(t, swatchColour("lantern", "base", r));
    }
    for (let t = 0; t < Sp.spines; t++) {
      e.setColorAt(zp + t, r);
    }
    for (let t = 0; t < 10; t++) {
      e.setColorAt(Bp + t, swatchColour("teal", "light", r));
    }
    Lp.forEach((t, n) =>
      e.setColorAt(Vp + n, swatchColour(n % 2 ? "sunflower" : "lantern", "base", r)),
    );
    let i = animate ? rt.storyTime : jp.hold;
    m(e, i, rt.pose.story);
    p(i);
    fRef.current = {
      shown: rt.pose.story,
      at: i,
    };
  }, []);
  useFrame(() => {
    let e = cRef.current;
    if (!e) {
      return;
    }
    let r = rt.pose.story;
    let i = animate ? rt.storyTime : jp.hold;
    let a = fRef.current;
    if (r !== a.shown || (rt.storyOn && i !== a.at)) {
      a.shown = r;
      a.at = i;
      m(e, i, r);
      p(i);
    }
  });
  return (
    <group ref={rRef}>
      <mesh geometry={l.body} material={look.body} castShadow={true} receiveShadow={true} />
      <mesh geometry={l.window} material={look.window} />
      <group ref={iRef} position={Y.pivot}>
        <mesh geometry={l.beam} material={look.body} receiveShadow={true} />
      </group>
      <group ref={aRef} position={Y.crank}>
        <mesh geometry={l.crank} material={look.body} receiveShadow={true} />
      </group>
      <mesh ref={oRef} geometry={l.rod} material={look.body} />
      <mesh ref={sRef} geometry={l.rod} material={look.body} />
      <instancedMesh ref={cRef} args={[l.spark, look.glow, Hp]} frustumCulled={false} />
    </group>
  );
}
export var qp = 3;
