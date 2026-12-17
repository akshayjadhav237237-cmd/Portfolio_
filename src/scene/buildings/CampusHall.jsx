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
  CylinderGeometry,
  Euler,
  Matrix4,
  OctahedronGeometry,
  Quaternion,
  Vector3,
} from "three";
import { Nc, jc } from "./glow.js";
import { mergeParts, paint, roundedBox } from "../../three/geometry.js";
var Tl = 0.1;
var El = {
  x0: -1.25,
  x1: 1.25,
  z0: -0.15,
  z1: 0.65,
  top: 1.42,
};
var Dl = {
  x0: -1.25,
  x1: -0.45,
  z0: -0.98,
  z1: -0.15,
  top: 1.42,
};
var Ol = {
  x0: -0.34,
  x1: 0.34,
  z0: -0.15,
  z1: 0.78,
  top: 2.02,
};
var kl = {
  x0: 0.62,
  x1: 0.98,
  z0: -0.05,
  z1: 0.25,
  top: 1.72,
};
var Al = 0.74;
var jl = [0.44, 1.06];
var Ml = {
  w: 0.2,
  h: 0.3,
};
var Nl = {
  at: [0, 1.72, Ol.z1 + 0.04],
  radius: 0.2,
};
var Pl = {
  hour: [0.034, 0.12],
  minute: [0.024, 0.17],
  depth: 0.012,
};
var Fl = ["roof", "base"];
var Il = ["roof", "dark"];
var Ll = ["cream", "light"];
function Rl({ x0, x1, z0, z1, top }) {
  let a = x1 - x0;
  let o = z1 - z0;
  let s = (x0 + x1) / 2;
  let c = (z0 + z1) / 2;
  let l = top - 0.07 - Tl;
  return [
    paint(new BoxGeometry(a, l, o), Fl, {
      at: [s, Tl + l / 2, c],
    }),
    paint(
      new BoxGeometry(a + 0.05, 0.08, o + 0.05),
      (e, { normal }) =>
        normal.y > 0.5 ? ["stone", "base"] : normal.y < -0.5 ? ["cream", "dark"] : Ll,
      {
        at: [s, top - 0.04, c],
      },
    ),
  ];
}
function zl({ x0, x1, z0, z1 }, i) {
  return paint(new BoxGeometry(x1 - x0 + 0.03, 0.05, z1 - z0 + 0.03), Ll, {
    at: [(x0 + x1) / 2, i, (z0 + z1) / 2],
  });
}
function Bl(e, t, n = Ml.w, r = Ml.h) {
  let i = [0, t, 0];
  let a = (n) => [e[0] + Math.sin(t) * n, e[2] + Math.cos(t) * n];
  let [o, s] = a(0.03);
  let [c, l] = a(0.01);
  return {
    body: [
      paint(new BoxGeometry(n + 0.06, 0.035, 0.06), Ll, {
        at: [o, e[1] - r / 2 - 0.02, s],
        rot: i,
      }),
    ],
    glass: [
      paint(new BoxGeometry(n, r, 0.03), ["lantern", "base"], {
        at: [c, e[1], l],
        rot: i,
      }),
    ],
  };
}
function Vl(e, t, n, r) {
  return paint(new BoxGeometry(t - e, 0.05, 0.03), Il, {
    at: [(e + t) / 2, n, r],
  });
}
function Hl() {
  let e = [
    paint(
      roundedBox(2.6, Tl, 1.96, 0.03),
      (e, { normal }) => (normal.y > 0.7 ? ["stone", "light"] : ["stone", "base"]),
      {
        at: [0, Tl / 2, 0],
      },
    ),
    ...Rl(El),
    ...Rl(Dl),
    ...Rl(kl),
    zl(El, Al),
    zl(Dl, Al),
  ];
  let t = [];
  let n = (n) => {
    e.push(...n.body);
    t.push(...n.glass);
  };
  let r = Ml.h / 2 + 0.045;
  for (let t of jl) {
    for (let e of [-0.98, -0.58, 0.58, 0.98]) {
      n(Bl([e, t, El.z1], 0));
    }
    for (let n of [-1, 1]) {
      e.push(Vl(n > 0 ? 0.42 : -1.16, n > 0 ? 1.16 : -0.42, t + r, El.z1 + 0.012));
    }
    n(Bl([El.x1, t, 0.25], Math.PI / 2));
    for (let e of [-0.38, -0.76]) {
      n(Bl([Dl.x1, t, e], Math.PI / 2));
    }
  }
  return {
    body: e,
    glass: t,
  };
}
function Ul() {
  let e = Ol.z1;
  let t = [
    ...Rl(Ol),
    zl(Ol, Al),
    zl(Ol, El.top - 0.02),
    paint(new BoxGeometry(0.28, 0.44, 0.03), ["wood", "dark"], {
      at: [0, 0.32, e + 0.005],
    }),
    paint(new BoxGeometry(0.62, 0.045, 0.22), Ll, {
      at: [0, 0.62, e + 0.11],
    }),
    ...[-0.27, 0.27].map((t) =>
      paint(new BoxGeometry(0.035, 0.52, 0.035), Ll, {
        at: [t, 0.36, e + 0.2],
      }),
    ),
  ];
  let n = Bl([0, jl[1], e], 0, 0.36, 0.3);
  return {
    body: [...t, ...n.body],
    glass: n.glass,
  };
}
function Wl() {
  let [e, t, n] = Nl.at;
  let r = [Math.PI / 2, 0, 0];
  let i = [
    paint(new CylinderGeometry(Nl.radius + 0.035, Nl.radius + 0.035, 0.04, 16), ["iron", "base"], {
      at: [e, t, n - 0.01],
      rot: r,
    }),
    paint(new CylinderGeometry(Nl.radius, Nl.radius, 0.03, 16), ["cream", "light"], {
      at: [e, t, n + 0.005],
      rot: r,
    }),
    paint(new OctahedronGeometry(0.022), ["brass", "base"], {
      at: [e, t, n + 0.04],
    }),
  ];
  for (let r = 0; r < 12; r++) {
    let a = (r * Math.PI) / 6;
    let o = r % 3 == 0;
    let s = Nl.radius - (o ? 0.04 : 0.03);
    i.push(
      paint(new BoxGeometry(o ? 0.026 : 0.016, o ? 0.06 : 0.034, 0.01), ["iron", "base"], {
        at: [e + Math.sin(a) * s, t + Math.cos(a) * s, n + 0.022],
        rot: [0, 0, -a],
      }),
    );
  }
  return i;
}
function Gl() {
  return paint(
    new CylinderGeometry(0.12, 0.13, 0.2, 8),
    (e, { normal }) => (normal.y > 0.5 ? ["iron", "light"] : ["iron", "base"]),
    {
      at: [(Dl.x0 + Dl.x1) / 2, Dl.top + 0.1, -0.62],
    },
  );
}
function Kl() {
  return paint(new BoxGeometry(1, 1.12, 1), ["iron", "dark"], {
    at: [0, 0.44, 0],
  });
}
function ql() {
  let e = Hl();
  let t = Ul();
  return {
    body: mergeParts([...e.body, ...t.body, ...Wl(), Gl()]),
    window: mergeParts([...e.glass, ...t.glass]),
    hand: Kl(),
    lamp: {
      at: [0, 0.5, Ol.z1 + 0.35],
      radius: 1.7,
    },
  };
}
function Jl(e, t) {
  let n = Math.floor(t) % 60;
  return {
    hour: (((e % 12) + n / 60) / 12) * Math.PI * 2,
    minute: (n / 60) * Math.PI * 2,
  };
}
var Yl = Jl(10, 10);
var Xl = Math.PI * 2;
var Zl = {
  wake: 1.5,
  tick: 0.35,
};
var Ql = (e, t) => e + ((((t - e) % Xl) + Xl) % Xl);
var $l = (e) => ({
  shown: e,
  from: e,
  to: e,
  t: 1,
  duration: 1,
});
var eu = (e) => {
  let t = Math.min(1, e) - 1;
  return 1 + t * 2.4 * t * t + t * 1.4 * t;
};
export function CampusHall({ look, rt, animate }) {
  let rRef = useRef(null);
  let iRef = useRef(null);
  let a = useMemo(() => ql(), []);
  jc([a.body, a.window, a.hand]);
  Nc(rt, rRef, [a.lamp]);
  let oRef = useRef({
    hour: $l(Yl.hour),
    minute: $l(Yl.minute),
    running: false,
    checked: -1,
  });
  let s = useMemo(
    () => ({
      m: new Matrix4(),
      q: new Quaternion(),
      e: new Euler(),
      p: new Vector3(),
      s: new Vector3(),
    }),
    [],
  );
  let c = (e, t, n) => {
    let { m, q, e: a, p, s: c } = s;
    let l = (t, n, [s, l], u) => {
      q.setFromEuler(a.set(0, 0, -n));
      e.setMatrixAt(
        t,
        m.compose(p.set(Nl.at[0], Nl.at[1], Nl.at[2] + 0.035 + u), q, c.set(s, l, Pl.depth)),
      );
    };
    l(0, t, Pl.hour, 0);
    l(1, n, Pl.minute, Pl.depth + 0.002);
    e.instanceMatrix.needsUpdate = true;
  };
  useLayoutEffect(() => {
    if (iRef.current) {
      c(iRef.current, oRef.current.hour.shown, oRef.current.minute.shown);
    }
  }, []);
  useFrame((e, r) => {
    let a = iRef.current;
    if (!a) {
      return;
    }
    let s = oRef.current;
    let l = rt.pose.story;
    let u = animate && rt.storyOn;
    let d = (e, t, n, r = 0) => {
      let i = Ql(e.shown, t) + r;
      if (!(Math.abs(i - e.to) < 0.000001) || !(e.t >= 1)) {
        Object.assign(e, {
          from: e.shown,
          to: i,
          t: +!u,
          duration: n,
        });
      }
    };
    if (l !== s.running) {
      s.running = l;
      s.checked = -1;
      if (!l) {
        d(s.hour, Yl.hour, 0);
        d(s.minute, Yl.minute, 0);
        s.hour.t = s.minute.t = 1;
      } else {
        let e = new Date();
        let t = Jl(e.getHours(), e.getMinutes());
        d(s.hour, t.hour, Zl.wake);
        d(s.minute, t.minute, Zl.wake, Xl);
      }
    } else if (l) {
      let e = new Date();
      let t = e.getHours() * 60 + e.getMinutes();
      if (t !== s.checked) {
        let n = s.checked < 0;
        s.checked = t;
        if (!n) {
          let t = Jl(e.getHours(), e.getMinutes());
          d(s.hour, t.hour, Zl.tick);
          d(s.minute, t.minute, Zl.tick);
        }
      }
    }
    let f = false;
    for (let e of [s.hour, s.minute]) {
      if (e.t < 1) {
        e.t = Math.min(1, e.t + Math.min(r, 0.1) / e.duration);
      }
      let t =
        e.t >= 1
          ? e.to
          : e.from + (e.to - e.from) * (e.duration >= Zl.wake ? 1 - (1 - e.t) ** 3 : eu(e.t));
      if (t !== e.shown) {
        f = true;
      }
      e.shown = t;
    }
    if (f) {
      c(a, s.hour.shown, s.minute.shown);
    }
  });
  return (
    <group ref={rRef}>
      <mesh geometry={a.body} material={look.body} castShadow={true} receiveShadow={true} />
      <mesh geometry={a.window} material={look.window} />
      <instancedMesh ref={iRef} args={[a.hand, look.body, 2]} frustumCulled={false} />
    </group>
  );
}
