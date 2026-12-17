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
  Color,
  ConeGeometry,
  CylinderGeometry,
  Matrix4,
  OctahedronGeometry,
  QuadraticBezierCurve3,
  Quaternion,
  Vector3,
} from "three";
import { hC } from "../../models/props.js";
import { Nc, jc } from "./glow.js";
import { Yy, mergeParts, paint, roundedBox, swatchColour } from "../../three/geometry.js";
var nu = 0.1;
var U = {
  w: 1.3,
  h: 0.95,
  d: 1.1,
  x: 0.27,
  z: 0.2,
};
var ru = nu + U.h;
var iu = U.z + U.d / 2;
var au = U.x - U.w / 2;
var ou = {
  x: -0.7,
  z: -0.52,
  base: 0.17,
  top: 0.05,
  height: 2.2,
};
var su = {
  at: [0.12, 0.64, iu],
  w: 0.5,
  h: 0.32,
};
var cu = [0.08, -0.08].flatMap((e) =>
  [-0.18, -0.09, 0, 0.09, 0.18].map((t) => [su.at[0] + t, su.at[1] + e, iu + 0.03]),
);
var lu = [-0.24, 0, 0.24].map((e) => [ou.x + 0.06, ou.height - 0.12, ou.z + e]);
var uu = [0.04, 0.2, 0.36].map((e) => [au - 0.07, 0.8, e]);
var du = lu.map((e, t) => {
  let n = new Vector3(...e);
  let r = new Vector3(...uu[t]);
  let i = n.clone().lerp(r, 0.5);
  i.y -= 0.28;
  i.x -= 0.05;
  return new QuadraticBezierCurve3(n, i, r);
});
function fu() {
  let e = ["teal", "base"];
  let t = ["teal", "dark"];
  let n = ["iron", "base"];
  let [r, i, a] = su.at;
  let o = [
    paint(
      roundedBox(1.9, nu, 1.7, 0.03),
      (e, { normal }) => (normal.y > 0.7 ? ["stone", "light"] : ["stone", "base"]),
      {
        at: [0, nu / 2, 0],
      },
    ),
    paint(new BoxGeometry(U.w, U.h, U.d), e, {
      at: [U.x, nu + U.h / 2, U.z],
    }),
    paint(new BoxGeometry(U.w + 0.04, 0.08, U.d + 0.04), n, {
      at: [U.x, 0.14, U.z],
    }),
    paint(roundedBox(U.w + 0.12, 0.08, U.d + 0.12, 0.02), n, {
      at: [U.x, ru + 0.04, U.z],
    }),
    paint(roundedBox(0.38, 0.22, 0.32, 0.03), ["stone", "light"], {
      at: [0.62, ru + 0.19, -0.05],
    }),
    paint(new CylinderGeometry(0.11, 0.11, 0.02, 8), ["iron", "dark"], {
      at: [0.62, ru + 0.31, -0.05],
    }),
    paint(new CylinderGeometry(0.04, 0.04, 0.24, 6), n, {
      at: [0.05, ru + 0.18, 0.45],
    }),
    paint(new BoxGeometry(su.w, su.h, 0.02), ["iron", "dark"], {
      at: [r, i, a + 0.005],
    }),
    ...[-1, 1].map((e) =>
      paint(new BoxGeometry(su.w + 0.08, 0.04, 0.05), n, {
        at: [r, i + (e * (su.h + 0.04)) / 2, a + 0.02],
      }),
    ),
    ...[-1, 1].map((e) =>
      paint(new BoxGeometry(0.04, su.h, 0.05), n, {
        at: [r + (e * (su.w + 0.04)) / 2, i, a + 0.02],
      }),
    ),
    paint(new BoxGeometry(su.w, 0.012, 0.015), n, {
      at: [r, i, a + 0.02],
    }),
    paint(new BoxGeometry(0.3, 0.62, 0.04), ["iron", "light"], {
      at: [0.7, 0.43000000000000005, iu + 0.01],
    }),
    paint(new BoxGeometry(0.03, 0.1, 0.03), ["brass", "base"], {
      at: [0.6, 0.44000000000000006, iu + 0.04],
    }),
    paint(roundedBox(0.08, 0.3, 0.48, 0.02), n, {
      at: [au - 0.03, 0.8, 0.2],
    }),
  ];
  for (let e of [-0.27, 0.46, 0.92]) {
    o.push(
      paint(new BoxGeometry(0.035, U.h - 0.06, 0.025), t, {
        at: [e, nu + U.h / 2, iu + 0.012],
      }),
    );
  }
  for (let e = 0; e < 6; e++) {
    o.push(
      paint(new BoxGeometry(0.025, U.h - 0.06, 0.035), t, {
        at: [U.x + U.w / 2 + 0.012, nu + U.h / 2, U.z - 0.45 + e * 0.18],
      }),
    );
  }
  return o;
}
function pu() {
  let e = [];
  let t = ["iron", "base"];
  let n = new Vector3(0, 1, 0);
  let r = (e, t, n) => {
    let r = e / ou.height;
    let i = ou.base + (ou.top - ou.base) * r;
    return new Vector3(ou.x + t * i, nu + e, ou.z + n * i);
  };
  let i = [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ];
  let a = (e, r, i = 0.035) =>
    paint(
      new BoxGeometry(1, i, i),
      t,
      Yy(e, r, Math.abs(r.y - e.y) > e.distanceTo(r) * 0.9 ? new Vector3(1, 0, 0) : n),
    );
  for (let [t, n] of i) {
    e.push(a(r(-0.1, t, n), r(ou.height, t, n), 0.045));
  }
  let o = [0.55, 1.15, 1.7];
  for (let t = 0; t < o.length; t++) {
    let n = o[t];
    for (let s = 0; s < 4; s++) {
      let [c, l] = i[s];
      let [u, d] = i[(s + 1) % 4];
      e.push(a(r(n, c, l), r(n, u, d), 0.025));
      if (t < 2) {
        e.push(a(r(n, c, l), r(o[t + 1], u, d), 0.02));
      }
    }
  }
  let s = nu + ou.height - 0.04;
  e.push(
    paint(new BoxGeometry(0.06, 0.06, 0.66), t, {
      at: [ou.x + 0.02, s, ou.z],
    }),
  );
  e.push(
    paint(new ConeGeometry(0.09, 0.18, 4), t, {
      at: [ou.x, nu + ou.height + 0.08, ou.z],
      rot: [0, Math.PI / 4, 0],
    }),
  );
  for (let t of lu) {
    e.push(
      paint(new CylinderGeometry(0.03, 0.04, 0.1, 6), ["teal", "light"], {
        at: [t[0], t[1] + 0.05, t[2]],
      }),
    );
  }
  return e;
}
function mu() {
  return {
    body: mergeParts([...fu(), ...pu(), ...du.map((e) => hC(e, 0.018, ["iron", "dark"], 10, 4))]),
    spark: paint(new OctahedronGeometry(0.5, 0), ["snow", "light"]),
    lamp: {
      at: [su.at[0], 0.55, iu + 0.4],
      radius: 1.2,
    },
  };
}
var hu = {
  perCable: 4,
  travel: 2.4,
  size: 0.075,
};
function gu(e, t) {
  let n = (e / hu.travel + t / hu.perCable) % 1;
  let r = n / 0.9;
  if (r <= 1) {
    return {
      u: r,
      scale: 1,
    };
  }
  let i = (n - 0.9) / 0.1;
  return {
    u: 1,
    scale: 1 + Math.sin(Math.PI * Math.min(1, i)) * 0.9 * (1 - i * 0.6),
  };
}
function _u(e, t) {
  let n = Math.floor(e * (2.2 + (t % 3) * 0.9) + t * 1.7);
  let r = Math.sin(n * 12.9898 + t * 78.233) * 43758.5453;
  return r - Math.floor(r) > 0.32;
}
var vu = du.length * hu.perCable;
var yu = 0.038;
var bu = [
  ["meadow", "light"],
  ["meadow", "light"],
  ["lantern", "base"],
  ["teal", "light"],
];
export function RelayStation({ look, rt }) {
  let nRef = useRef(null);
  let rRef = useRef(null);
  let i = useMemo(() => mu(), []);
  jc([i.body, i.spark]);
  Nc(rt, nRef, [i.lamp]);
  let a = useMemo(
    () => ({
      m: new Matrix4(),
      q: new Quaternion(),
      p: new Vector3(),
      s: new Vector3(),
    }),
    [],
  );
  let oRef = useRef({
    shown: true,
    last: -1,
  });
  let s = (e, t, n) => {
    let { m, q, p, s } = a;
    for (let a = 0; a < du.length; a++) {
      for (let c = 0; c < hu.perCable; c++) {
        let { u: l, scale } = gu(t, c);
        du[a].getPoint(l, p);
        e.setMatrixAt(a * hu.perCable + c, m.compose(p, q, s.setScalar(n ? hu.size * scale : 0)));
      }
    }
    for (let a = 0; a < cu.length; a++) {
      e.setMatrixAt(vu + a, m.compose(p.set(...cu[a]), q, s.setScalar(n && _u(t, a) ? yu : 0)));
    }
    e.instanceMatrix.needsUpdate = true;
  };
  useLayoutEffect(() => {
    let e = rRef.current;
    if (!e) {
      return;
    }
    let n = new Color();
    for (let t = 0; t < vu; t++) {
      e.setColorAt(t, swatchColour("teal", "light", n));
    }
    cu.forEach((t, r) => {
      let [i, a] = bu[(r * 7) % bu.length];
      e.setColorAt(vu + r, swatchColour(i, a, n));
    });
    e.instanceColor.needsUpdate = true;
    s(e, 0, rt.pose.story);
    oRef.current.shown = rt.pose.story;
  }, []);
  useFrame(() => {
    let e = rRef.current;
    if (!e) {
      return;
    }
    let n = rt.pose.story;
    let i = oRef.current;
    if (n !== i.shown || (n && rt.storyOn && rt.storyTime !== i.last)) {
      i.shown = n;
      i.last = rt.storyTime;
      s(e, rt.storyTime, n);
    }
  });
  return (
    <group ref={nRef}>
      <mesh geometry={i.body} material={look.body} castShadow={true} receiveShadow={true} />
      <instancedMesh ref={rRef} args={[i.spark, look.glow, vu + cu.length]} frustumCulled={false} />
    </group>
  );
}
