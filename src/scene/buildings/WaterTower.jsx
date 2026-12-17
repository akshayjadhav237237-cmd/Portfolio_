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
  Quaternion,
  Vector3,
} from "three";
import { pC } from "../../models/props.js";
import { Nc, jc } from "./glow.js";
import { Yy, mergeParts, paint, roundedBox, swatchColour } from "../../three/geometry.js";
var nf = 0.05;
var rf = 0.2;
var af = 0.085;
var of = [-0.44, 0, 0.44].map((e) => ({
  shed: [-0.93, 0, e],
  from: [-0.74, rf, e],
  to: [-0.24, rf, e * 0.36],
}));
var K = {
  at: [0.03, 0, 0],
  r: 0.27,
  h: 1,
};
var sf = {
  from: [0.32, rf, 0.12],
  to: [0.86, rf, 0.12],
};
var cf = [0.97, 0, 0.12];
var q = {
  at: [0.66, 0.78, -0.5],
  w: 0.66,
  h: 0.46,
};
var lf = [-0.42, 0, -0.6];
var uf = {
  at: [lf[0], 0.43, lf[2] + 0.125],
  r: 0.085,
};
function df(e, t) {
  let n = new Vector3(e[0], e[1] - 0.02, e[2]);
  let r = new Vector3(t[0], t[1] - 0.02, t[2]);
  let i = new Vector3(0, 1, 0);
  let a = [
    paint(
      new BoxGeometry(1, 0.04, 0.13),
      (e, { normal }) => (normal.y > 0.7 ? ["iron", "dark"] : ["iron", "base"]),
      Yy(n, r, i),
    ),
  ];
  for (let e of [0.2, 0.8]) {
    let t = n.clone().lerp(r, e);
    a.push(
      paint(new BoxGeometry(0.03, t.y, 0.1), ["iron", "light"], {
        at: [t.x, t.y / 2, t.z],
      }),
    );
  }
  return a;
}
function ff(e, t, n, r, i, a) {
  return [
    paint(new BoxGeometry(t, n, r), [...i], {
      at: [e[0], e[1] + n / 2, e[2]],
    }),
    paint(pC(t + 0.06, r + 0.08, n * 0.45), [a, "base"], {
      at: [e[0], e[1] + n, e[2]],
    }),
  ];
}
function pf() {
  let e = ["iron", "base"];
  let [t, , n] = K.at;
  let r = [
    paint(
      roundedBox(2.24, nf, 1.44, 0.02),
      (e, { normal }) => (normal.y > 0.7 ? ["stone", "light"] : ["stone", "base"]),
      {
        at: [0, nf / 2, 0],
      },
    ),
    paint(new CylinderGeometry(K.r + 0.04, K.r + 0.05, 0.1, 10), ["stone", "base"], {
      at: [t, 0.1, n],
    }),
    paint(
      new CylinderGeometry(K.r, K.r, K.h, 10, 3),
      (e, { centroid, normal }) =>
        Math.abs(normal.y) > 0.7
          ? ["iron", "base"]
          : ["teal", Math.floor((centroid.y - nf) / (K.h / 3)) % 2 ? "base" : "dark"],
      {
        at: [t, nf + K.h / 2, n],
      },
    ),
    paint(new CylinderGeometry(K.r + 0.03, K.r + 0.03, 0.05, 10), ["brass", "base"], {
      at: [t, nf + K.h, n],
    }),
    paint(new ConeGeometry(K.r + 0.05, 0.3, 10), ["iron", "light"], {
      at: [t, nf + K.h + 0.17, n],
    }),
    paint(new CylinderGeometry(0.012, 0.012, 0.22, 4), e, {
      at: [t, nf + K.h + 0.42, n],
    }),
    paint(new CylinderGeometry(0.13, 0.08, 0.16, 6), ["brass", "dark"], {
      at: [cf[0], 0.14, cf[2]],
    }),
    paint(new BoxGeometry(0.05, 0.08, 0.05), e, {
      at: [cf[0], 0.04, cf[2]],
    }),
    ...df(sf.from, sf.to),
    ...[-1, 1].map((e) =>
      paint(new BoxGeometry(0.05, q.at[1], 0.05), ["wood-dark", "base"], {
        at: [q.at[0] + e * (q.w / 2 - 0.05), q.at[1] / 2, q.at[2] - 0.03],
      }),
    ),
    paint(roundedBox(q.w + 0.06, q.h + 0.06, 0.05, 0.015), ["wood-dark", "base"], {
      at: [q.at[0], q.at[1], q.at[2] - 0.03],
    }),
    paint(new BoxGeometry(q.w - 0.02, q.h - 0.02, 0.01), ["sky-indigo", "base"], {
      at: q.at,
    }),
    paint(new BoxGeometry(q.w * 0.84, 0.012, 0.006), ["cream", "base"], {
      at: [q.at[0], q.at[1] - q.h * 0.4, q.at[2] + 0.008],
    }),
    paint(new BoxGeometry(0.012, q.h * 0.8, 0.006), ["cream", "base"], {
      at: [q.at[0] - q.w * 0.42, q.at[1], q.at[2] + 0.008],
    }),
    ...ff(lf, 0.28, 0.36, 0.24, ["cream", "light"], "roof"),
    paint(new CylinderGeometry(uf.r + 0.02, uf.r + 0.02, 0.02, 8), ["brass", "base"], {
      at: [uf.at[0], uf.at[1], uf.at[2] - 0.005],
      rot: [Math.PI / 2, 0, 0],
    }),
    paint(new CylinderGeometry(uf.r, uf.r, 0.02, 8), ["cream", "light"], {
      at: [uf.at[0], uf.at[1], uf.at[2]],
      rot: [Math.PI / 2, 0, 0],
    }),
  ];
  of.forEach(({ shed, from, to }, o) => {
    r.push(
      ...ff(
        shed,
        0.34,
        0.3,
        0.3,
        o === 1 ? ["wood", "base"] : ["cream", "base"],
        o === 1 ? "teal" : "roof",
      ),
    );
    r.push(
      paint(new BoxGeometry(0.02, 0.17, 0.14), ["wood-dark", "dark"], {
        at: [shed[0] + 0.171, 0.12, shed[2]],
      }),
    );
    r.push(...df(from, to));
    let s = Math.atan2(to[2] - n, to[0] - t);
    r.push(
      paint(new BoxGeometry(0.04, 0.13, 0.15), ["iron", "dark"], {
        at: [t + Math.cos(s) * (K.r - 0.005), 0.26, n + Math.sin(s) * (K.r - 0.005)],
        rot: [0, -s, 0],
      }),
    );
  });
  r.push(
    paint(new BoxGeometry(0.04, 0.13, 0.15), ["iron", "dark"], {
      at: [t + K.r - 0.005, 0.26, sf.from[2]],
    }),
  );
  return {
    body: mergeParts(r),
    box: paint(new BoxGeometry(1, 1, 1), ["snow", "light"]),
    lamp: {
      at: [sf.to[0], 0.5, 0.75],
      radius: 1.1,
    },
  };
}
var J = {
  every: 3,
  first: 0.3,
  speed: 0.32,
  inside: 0.6,
  gap: 0.38,
  wave: 0.5,
  drop: 0.25,
  reset: 20,
  fall: 0.4,
  perBar: 6,
  hold: 17.2,
};
var mf = (e) => 4 + (e % 3);
var hf = of.map(({ from, to }) => Math.hypot(to[0] - from[0], to[2] - from[2]));
var gf = Math.hypot(sf.to[0] - sf.from[0], sf.to[2] - sf.from[2]);
function _f(e, t) {
  let n = (t + e) % 3;
  let r = J.first + e * J.every + Math.floor(t / 3) * J.wave;
  let i = r + hf[n] / J.speed;
  let a = J.first + e * J.every + J.wave + Math.max(...hf) / J.speed + J.inside + t * J.gap;
  return {
    producer: n,
    leave: r,
    enter: i,
    emerge: a,
    consumed: a + gf / J.speed + J.drop,
  };
}
var vf = (e, t, n) => [
  e[0] + (t[0] - e[0]) * n,
  e[1] + (t[1] - e[1]) * n,
  e[2] + (t[2] - e[2]) * n,
];
var yf = af / 2;
function bf(e) {
  let t = [];
  let n = [, , , , , ,].fill(0);
  let r = [false, false, false];
  let i = Math.floor(e / J.reset) * J.reset;
  let a = Math.min(1, (i + J.reset - e) / J.fall);
  let o = Math.floor((e - J.first) / J.every);
  for (let a = Math.max(0, o - Math.ceil(J.reset / J.every) - 3); a <= o; a++) {
    for (let o = 0; o < mf(a); o++) {
      let s = _f(a, o);
      if (s.consumed >= i && s.consumed <= e) {
        n[o % 6] += 1;
      }
      if (e >= s.enter && e - s.enter < 0.3) {
        r[s.producer] = true;
      }
      if (e < s.leave || e >= s.consumed) {
        continue;
      }
      let c = of[s.producer];
      let l;
      let u = 1;
      if (e < s.enter) {
        l = vf(c.from, c.to, (e - s.leave) / (s.enter - s.leave));
        u = Math.min(1, (e - s.leave) / 0.15);
      } else if (e < s.emerge) {
        continue;
      } else {
        let t = s.consumed - J.drop;
        if (e < t) {
          l = vf(sf.from, sf.to, (e - s.emerge) / (t - s.emerge));
        } else {
          let n = (e - t) / J.drop;
          l = [sf.to[0] + (cf[0] - sf.to[0]) * n, sf.to[1] - n * 0.05, sf.to[2]];
          u = 1 - n;
        }
      }
      t.push({
        at: [l[0], l[1] + yf, l[2]],
        scale: u,
        producer: s.producer,
      });
    }
  }
  return {
    boxes: t,
    bars: n.map((e) => Math.min(1, e / J.perBar) * a),
    slots: r,
    hand: ((e - J.first) / J.every) * Math.PI * 2,
  };
}
var xf = ["teal", "petal", "sunflower"];
var Sf = 18;
var Cf = 19;
var wf = 6 + of.length;
var Tf = new Vector3(0, 0, 1);
export function WaterTower({ look, rt, animate }) {
  let rRef = useRef(null);
  let iRef = useRef(null);
  let aRef = useRef(null);
  let o = useMemo(() => pf(), []);
  jc([o.body, o.box]);
  Nc(rt, rRef, [o.lamp]);
  let s = useMemo(
    () => ({
      m: new Matrix4(),
      q: new Quaternion(),
      p: new Vector3(),
      s: new Vector3(),
    }),
    [],
  );
  let cRef = useRef({
    shown: true,
    at: -1,
  });
  let l = (e, t, n, r) => {
    let { m: i, q: a, p: o, s: c } = s;
    let l = r ? bf(n) : null;
    let u = new Color();
    for (let t = 0; t < 18; t++) {
      let n = l?.boxes[t];
      if (n) {
        e.setMatrixAt(t, i.compose(o.set(...n.at), a.identity(), c.setScalar(af * n.scale)));
        e.setColorAt(t, swatchColour(xf[n.producer], "base", u));
      } else {
        e.setMatrixAt(t, i.compose(o.set(0, 0, 0), a.identity(), c.setScalar(0)));
      }
    }
    let f = l?.hand ?? 0;
    a.setFromAxisAngle(Tf, -f);
    let p = uf.r * 0.8;
    o.set(uf.at[0] + Math.sin(f) * p * 0.5, uf.at[1] + Math.cos(f) * p * 0.5, uf.at[2] + 0.015);
    e.setMatrixAt(Sf, i.compose(o, a, c.set(0.012, p, 0.006)));
    e.instanceMatrix.needsUpdate = true;
    e.instanceColor.needsUpdate = true;
    a.identity();
    let m = q.w * 0.8;
    let h = q.h * 0.76;
    let g = q.at[1] - q.h * 0.4 + 0.006;
    for (let e = 0; e < 6; e++) {
      let n = (l?.bars[e] ?? 0) * h;
      let r = q.at[0] - m / 2 + 0.03 + (e + 0.5) * (m / 6);
      t.setMatrixAt(
        e,
        i.compose(
          o.set(r, g + n / 2, q.at[2] + 0.012),
          a,
          n > 0.002 ? c.set(m / 6 - 0.03, n, 0.01) : c.setScalar(0),
        ),
      );
    }
    of.forEach(({ to }, n) => {
      let r = Math.atan2(to[2] - K.at[2], to[0] - K.at[0]);
      let s = K.r + 0.01;
      let u = l?.slots[n] ?? false;
      t.setMatrixAt(
        6 + n,
        i.compose(
          o.set(K.at[0] + Math.cos(r) * s, rf + 0.17, K.at[2] + Math.sin(r) * s),
          a,
          c.setScalar(u ? 0.045 : 0),
        ),
      );
    });
    t.instanceMatrix.needsUpdate = true;
  };
  useLayoutEffect(() => {
    let e = iRef.current;
    let r = aRef.current;
    if (!e || !r) {
      return;
    }
    let o = new Color();
    for (let t = 0; t < 18; t++) {
      e.setColorAt(t, swatchColour("teal", "base", o));
    }
    e.setColorAt(Sf, swatchColour("iron", "dark", o));
    for (let e = 0; e < 6; e++) {
      r.setColorAt(e, swatchColour(e % 2 ? "sunflower" : "lantern", "base", o));
    }
    of.forEach((e, t) => r.setColorAt(6 + t, swatchColour(xf[t], "light", o)));
    r.instanceColor.needsUpdate = true;
    let s = animate ? rt.storyTime : J.hold;
    l(e, r, s, rt.pose.story);
    cRef.current = {
      shown: rt.pose.story,
      at: s,
    };
  }, []);
  useFrame(() => {
    let e = iRef.current;
    let r = aRef.current;
    if (!e || !r) {
      return;
    }
    let o = rt.pose.story;
    let s = animate ? rt.storyTime : J.hold;
    let u = cRef.current;
    if (o !== u.shown || (rt.storyOn && s !== u.at)) {
      u.shown = o;
      u.at = s;
      l(e, r, s, o);
    }
  });
  return (
    <group ref={rRef}>
      <mesh geometry={o.body} material={look.body} castShadow={true} receiveShadow={true} />
      <instancedMesh ref={iRef} args={[o.box, look.body, Cf]} frustumCulled={false} />
      <instancedMesh ref={aRef} args={[o.box, look.glow, wf]} frustumCulled={false} />
    </group>
  );
}
