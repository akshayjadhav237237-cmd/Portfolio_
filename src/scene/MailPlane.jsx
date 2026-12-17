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
import { useEffect, useMemo, useRef } from "react";
import {
  BoxGeometry,
  CylinderGeometry,
  IcosahedronGeometry,
  Matrix4,
  OctahedronGeometry,
  TorusGeometry,
  Vector3,
} from "three";
import { mC, pC } from "../models/props.js";
import { Oo } from "../planet/config.js";
import { Js } from "../planet/world.js";
import { jc } from "./buildings/glow.js";
import { useJourney } from "../state/journey.js";
import { mergeParts, paint } from "../three/geometry.js";
import { ul } from "../train/runtime.js";
var Pc = 0.12;
export function Fc() {
  let e = ["roof", "base"];
  let t = ["cream", "light"];
  let n = ["iron", "dark"];
  let r = [Math.PI / 2, 0, 0];
  return {
    body: mergeParts([
      paint(new CylinderGeometry(0.055, 0.03, 0.42, 6), e, {
        at: [0, Pc, 0],
        rot: r,
      }),
      paint(new CylinderGeometry(0.04, 0.056, 0.07, 6), ["iron", "base"], {
        at: [0, Pc, 0.245],
        rot: r,
      }),
      paint(new BoxGeometry(0.62, 0.018, 0.12), t, {
        at: [0, 0.08499999999999999, 0.06],
      }),
      paint(new BoxGeometry(0.66, 0.018, 0.12), t, {
        at: [0, 0.24, 0.07],
      }),
      ...[-1, 1].map((e) =>
        mC(new Vector3(e * 0.22, 0.09, 0.06), new Vector3(e * 0.22, 0.235, 0.07), 0.016, [
          "wood-dark",
          "base",
        ]),
      ),
      paint(new BoxGeometry(0.07, 0.02, 0.08), ["sky-indigo", "dark"], {
        at: [0, 0.16999999999999998, -0.04],
      }),
      paint(new BoxGeometry(0.24, 0.014, 0.07), t, {
        at: [0, 0.13, -0.19],
      }),
      paint(new BoxGeometry(0.014, 0.11, 0.08), ["roof", "dark"], {
        at: [0, 0.19, -0.19],
      }),
      ...[-1, 1].map((e) =>
        paint(new CylinderGeometry(0.035, 0.035, 0.02, 6), n, {
          at: [e * 0.08, 0.035, 0.1],
          rot: [0, 0, Math.PI / 2],
        }),
      ),
      ...[-1, 1].map((e) =>
        mC(new Vector3(e * 0.075, 0.035, 0.1), new Vector3(e * 0.03, 0.09, 0.08), 0.014, n),
      ),
    ]),
    prop: mergeParts([
      paint(new BoxGeometry(0.022, 0.26, 0.012), ["wood-dark", "base"]),
      paint(new OctahedronGeometry(0.022), ["iron", "light"], {
        at: [0, 0, 0.01],
      }),
    ]),
    propAt: [0, Pc, 0.29],
    light: paint(new OctahedronGeometry(0.02), ["lantern", "light"], {
      at: [0, 0.25, -0.23],
    }),
  };
}
var Ic = {
  altitude: 6,
  roll: 0.35,
  climb: 2.4,
  ramp: 2.5,
  loop: 7.2,
  end: 9,
  away: 30,
  grow: 1.4,
  vanish: 0.5,
};
var Lc = (e) => {
  let t = Math.min(1, Math.max(0, e));
  return t * t * (3 - t * 2);
};
function Rc(e) {
  let t = (Math.PI * 2) / (Ic.loop - Ic.ramp / 2);
  if (e < Ic.ramp) {
    return (t * e * e) / (Ic.ramp * 2);
  } else {
    return t * (e - Ic.ramp / 2);
  }
}
function zc(e, t) {
  let n = (Oo.radius + Ic.altitude - t.radius) * Lc((e - Ic.roll) / (Ic.climb - Ic.roll));
  let r = e > Ic.loop ? Ic.away * ((e - Ic.loop) / (Ic.end - Ic.loop)) ** 2 : 0;
  return t.radius + n + r;
}
function Bc(e, t, n) {
  let r = Rc(e);
  return n
    .copy(t.up)
    .multiplyScalar(Math.cos(r))
    .addScaledVector(t.forward, Math.sin(r))
    .multiplyScalar(zc(e, t));
}
var Vc = new Vector3();
function Hc(e, t, n) {
  let r = n ?? {
    position: new Vector3(),
    forward: new Vector3(),
    scale: 1,
    done: false,
  };
  let i = Math.min(Math.max(e, 0), Ic.end);
  Bc(i, t, r.position);
  Bc(i + 0.02, t, Vc);
  r.forward.subVectors(Vc, r.position);
  if (r.forward.lengthSq() < 1e-12) {
    r.forward.copy(t.forward);
  }
  r.forward.normalize();
  let a = 1 - Lc((e - (Ic.end - Ic.vanish)) / Ic.vanish);
  r.scale = (1 + (Ic.grow - 1) * Lc(e / Ic.climb)) * a;
  r.done = e >= Ic.end;
  return r;
}
var Uc = 0.06;
var Wc = {
  x0: -0.22,
  x1: 1.18,
  z0: -0.86,
  z1: 0.04,
  wall: 0.9,
  roof: 0.48,
};
var Gc = (Wc.x0 + Wc.x1) / 2;
var Kc = Uc + Wc.wall;
var qc = {
  x: Gc,
  w: 0.3,
  h: 0.52,
};
var Jc = {
  at: [Gc, 0, 0.56],
  half: 0.3,
  pillar: 0.5,
  tube: 0.05,
};
var Yc = {
  at: [-0.8, 0, -0.28],
  w: 0.84,
  d: 0.96,
  top: 0.13,
};
export var Xc = [Yc.at[0], Yc.top, Yc.at[2] + 0.28];
var Zc = [0, 0, -1];
function Qc() {
  let e = Wc.x1 - Wc.x0;
  let t = Wc.z1 - Wc.z0;
  let n = (Wc.z0 + Wc.z1) / 2;
  let r = Wc.z1;
  let i = ["stone", "light"];
  return {
    body: [
      paint(new BoxGeometry(e + 0.12, Uc, t + 0.12), ["stone", "base"], {
        at: [Gc, Uc / 2, n],
      }),
      paint(
        new BoxGeometry(e, Wc.wall, t),
        (e, { centroid }) => ["cream", centroid.y < 0.18 ? "base" : "light"],
        {
          at: [Gc, Uc + Wc.wall / 2, n],
        },
      ),
      paint(
        pC(e + 0.16, t + 0.18, Wc.roof),
        (e, { normal }) => (Math.abs(normal.x) > 0.7 ? ["cream", "base"] : ["roof", "base"]),
        {
          at: [Gc, Kc, n],
        },
      ),
      paint(new BoxGeometry(e + 0.2, 0.05, 0.05), ["roof", "dark"], {
        at: [Gc, Kc + Wc.roof + 0.01, n],
      }),
      paint(new BoxGeometry(0.16, 0.36, 0.16), ["stone", "base"], {
        at: [Wc.x1 - 0.28, Kc + Wc.roof - 0.02, n - 0.16],
      }),
      paint(new BoxGeometry(0.2, 0.04, 0.2), ["stone", "dark"], {
        at: [Wc.x1 - 0.28, Kc + Wc.roof + 0.17, n - 0.16],
      }),
      paint(new BoxGeometry(qc.w, qc.h, 0.03), ["teal", "dark"], {
        at: [qc.x, Uc + qc.h / 2, r + 0.01],
      }),
      paint(new BoxGeometry(qc.w + 0.1, 0.05, 0.06), i, {
        at: [qc.x, Uc + qc.h + 0.02, r + 0.02],
      }),
      paint(new BoxGeometry(qc.w + 0.16, 0.04, 0.16), ["stone", "base"], {
        at: [qc.x, 0.08, r + 0.08],
      }),
      ...[-1, 1].map((e) =>
        paint(new BoxGeometry(0.19, 0.022, 0.012), ["roof", "base"], {
          at: [qc.x + e * 0.08, 0.8049999999999999, r + 0.035],
          rot: [0, 0, e * 0.6],
        }),
      ),
      ...[-1, 1].flatMap((e) => [
        paint(new BoxGeometry(0.3, 0.04, 0.07), i, {
          at: [qc.x + e * 0.46, 0.35, r + 0.03],
        }),
        paint(new BoxGeometry(0.3, 0.04, 0.05), i, {
          at: [qc.x + e * 0.46, 0.6599999999999999, r + 0.02],
        }),
        paint(new BoxGeometry(0.025, 0.28, 0.04), ["wood-dark", "base"], {
          at: [qc.x + e * 0.46, 0.505, r + 0.025],
        }),
      ]),
      paint(new CylinderGeometry(0.07, 0.075, 0.3, 7), ["roof", "base"], {
        at: [Wc.x0 + 0.06, 0.15, 0.42],
      }),
      paint(new IcosahedronGeometry(0.075, 0), ["roof", "dark"], {
        at: [Wc.x0 + 0.06, 0.3, 0.42],
        scale: [1, 0.55, 1],
      }),
      paint(new BoxGeometry(0.08, 0.015, 0.02), ["iron", "dark"], {
        at: [Wc.x0 + 0.06, 0.24, 0.49],
      }),
      ...[0.12, 0.3].map((e, t) =>
        paint(new BoxGeometry(0.2 - t * 0.02, 0.025, 0.12), ["stone", "base"], {
          at: [qc.x + (t ? 0.02 : -0.02), 0.012, r + e],
        }),
      ),
    ],
    window: [
      paint(new BoxGeometry(0.34, 0.21, 0.025), ["cream", "light"], {
        at: [qc.x, 0.78, r + 0.02],
      }),
      ...[-1, 1].map((e) =>
        paint(new BoxGeometry(0.26, 0.28, 0.02), ["lantern", "light"], {
          at: [qc.x + e * 0.46, 0.505, r + 0.008],
        }),
      ),
    ],
  };
}
function $c() {
  let [e, , t] = Jc.at;
  let n = ["stone", "light"];
  let r = Jc.pillar;
  return {
    body: [
      ...[-1, 1].flatMap((r) => [
        paint(new BoxGeometry(0.14, 0.06, 0.14), ["stone", "base"], {
          at: [e + r * Jc.half, 0.03, t],
        }),
        paint(new BoxGeometry(0.1, Jc.pillar, 0.1), n, {
          at: [e + r * Jc.half, Jc.pillar / 2, t],
        }),
      ]),
      paint(new TorusGeometry(Jc.half, Jc.tube, 4, 9, Math.PI), n, {
        at: [e, r, t],
      }),
      paint(new BoxGeometry(0.08, 0.1, 0.12), ["stone", "base"], {
        at: [e, r + Jc.half + 0.02, t],
      }),
    ],
    glow: [
      paint(new TorusGeometry(Jc.half - 0.06, 0.018, 3, 9, Math.PI), ["teal", "light"], {
        at: [e, r, t],
      }),
      ...[-1, 1].map((n) =>
        paint(new BoxGeometry(0.02, Jc.pillar - 0.06, 0.04), ["teal", "light"], {
          at: [e + n * (Jc.half - 0.06), (Jc.pillar + 0.06) / 2, t],
        }),
      ),
    ],
  };
}
function el() {
  let [e, , t] = Yc.at;
  let n = 0.04;
  return {
    body: [
      paint(
        new BoxGeometry(Yc.w, n, Yc.d),
        (e, { normal }) => (normal.y > 0.7 ? ["wood", "light"] : ["wood", "dark"]),
        {
          at: [e, Yc.top - n / 2, t],
        },
      ),
      ...[-1, 1].flatMap((r) =>
        [-1, 1].map((i) =>
          paint(new BoxGeometry(0.07, Yc.top - n, 0.07), ["wood-dark", "base"], {
            at: [e + (r * (Yc.w - 0.1)) / 2, (Yc.top - n) / 2, t + (i * (Yc.d - 0.1)) / 2],
          }),
        ),
      ),
      paint(new BoxGeometry(0.05, 0.004, Yc.d - 0.16), ["cream", "light"], {
        at: [e, Yc.top + 0.002, t],
      }),
    ],
    glow: [-1, 1].map((n) =>
      paint(new BoxGeometry(0.05, 0.05, 0.05), ["lantern", "light"], {
        at: [e + (n * (Yc.w - 0.08)) / 2, Yc.top + 0.025, t - Yc.d / 2 + 0.06],
      }),
    ),
  };
}
export function tl() {
  let e = Qc();
  let t = $c();
  let n = el();
  return {
    body: mergeParts([...e.body, ...t.body, ...n.body]),
    window: mergeParts(e.window),
    glow: mergeParts([...t.glow, ...n.glow]),
    lamps: [
      {
        at: [Jc.at[0], 0.5, Jc.at[2] + 0.3],
        radius: 1.3,
      },
      {
        at: [Yc.at[0], 0.3, Yc.at[2]],
        radius: 0.9,
      },
    ],
  };
}
export var nl = {
  parked: 1,
};
var rl = 0.05;
var il = 0.6;
var al = 40;
function ol() {
  let e = Js.flatMap((e) => e.buildings).find((e) => e.kind === "postOffice");
  if (!e) {
    return null;
  }
  let t = new Vector3(Xc[0], Xc[1] - rl, Xc[2]).applyQuaternion(e.quaternion).add(e.position);
  let n = t.clone().normalize();
  let r = new Vector3(...Zc).applyQuaternion(e.quaternion);
  return {
    up: n,
    forward: r.addScaledVector(n, -r.dot(n)).normalize(),
    radius: t.length(),
  };
}
export function MailPlane({ animate }) {
  let tRef = useRef(null);
  let nRef = useRef(null);
  let r = ul("contact");
  let i = useMemo(() => Fc(), []);
  jc([i.body, i.prop, i.light]);
  let a = useMemo(() => ol(), []);
  let o = useJourney((e) => e.mailFlights);
  let sRef = useRef(o);
  let cRef = useRef(null);
  let l = useMemo(
    () => ({
      pose: {
        position: new Vector3(),
        forward: new Vector3(),
        scale: 1,
        done: false,
      },
      m: new Matrix4(),
      x: new Vector3(),
      y: new Vector3(),
      s: new Vector3(),
    }),
    [],
  );
  useEffect(() => {
    if (o !== sRef.current) {
      sRef.current = o;
      if (animate && a && !cRef.current) {
        cRef.current = {
          t: 0,
        };
        nl.parked = 0;
      }
    }
  }, [o, animate, a]);
  useFrame((e, r) => {
    let i = tRef.current;
    if (!i) {
      return;
    }
    let o = Math.min(r, 0.1);
    let s = cRef.current;
    if (!s || !a) {
      i.visible = false;
      if (nl.parked < 1) {
        nl.parked = Math.min(1, nl.parked + o / il);
      }
      return;
    }
    s.t += o;
    let { pose, m: d, x, y, s: m } = l;
    Hc(s.t, a, pose);
    if (pose.done) {
      cRef.current = null;
      i.visible = false;
    } else {
      y.copy(pose.position).normalize();
      y.addScaledVector(pose.forward, -y.dot(pose.forward)).normalize();
      x.crossVectors(y, pose.forward);
      d.makeBasis(x, y, pose.forward).scale(m.setScalar(pose.scale)).setPosition(pose.position);
      i.matrix.copy(d);
      i.matrixWorldNeedsUpdate = true;
      i.visible = true;
      if (nRef.current) {
        nRef.current.rotation.z += al * o;
      }
    }
  });
  return (
    <group ref={tRef} matrixAutoUpdate={false} visible={false}>
      <mesh geometry={i.body} material={r.body} />
      <mesh ref={nRef} geometry={i.prop} material={r.body} position={i.propAt} />
      <mesh geometry={i.light} material={r.glow} />
    </group>
  );
}
