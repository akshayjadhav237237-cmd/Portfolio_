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
import {
  BoxGeometry,
  ConeGeometry,
  CylinderGeometry,
  IcosahedronGeometry,
  LatheGeometry,
  Matrix4,
  OctahedronGeometry,
  SphereGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
} from "three";
import { Yy, composeMatrix, convexHull, mergeParts, paint, roundedBox } from "../three/geometry.js";
import { hash3, mulberry32, nb, tb } from "../three/random.js";
import { Wt } from "../train/consist.js";
export var lC = [0.52, 1.7, 0];
export function uC() {
  let [e, t, n] = lC;
  let r = ["iron", "base"];
  return {
    body: mergeParts([
      paint(roundedBox(0.36, 0.22, 0.36, 0.04), ["stone", "base"], {
        at: [0, 0.1, 0],
      }),
      paint(roundedBox(0.13, 2.1, 0.13, 0.03), ["wood-dark", "base"], {
        at: [0, 1.2, 0],
      }),
      paint(new BoxGeometry(0.19, 0.06, 0.19), ["brass", "base"], {
        at: [0, 0.32, 0],
      }),
      paint(new BoxGeometry(0.19, 0.06, 0.19), ["brass", "base"], {
        at: [0, 2.05, 0],
      }),
      paint(new OctahedronGeometry(0.07), ["brass", "light"], {
        at: [0, 2.3, 0],
      }),
      paint(roundedBox(0.66, 0.08, 0.08, 0.02), ["wood-dark", "base"], {
        at: [0.3, 2.12, 0],
      }),
      paint(new BoxGeometry(0.05, 0.5, 0.05), ["wood-dark", "base"], {
        at: [0.17, 1.9, 0],
        rot: [0, 0, -0.8],
      }),
      paint(new BoxGeometry(0.02, 0.14, 0.02), r, {
        at: [e, t + 0.37, n],
      }),
      paint(new ConeGeometry(0.21, 0.17, 4), r, {
        at: [e, t + 0.27, n],
        rot: [0, Math.PI / 4, 0],
      }),
      paint(new OctahedronGeometry(0.04), ["brass", "base"], {
        at: [e, t + 0.38, n],
      }),
      paint(new BoxGeometry(0.3, 0.04, 0.3), r, {
        at: [e, t + 0.18, n],
      }),
      paint(new BoxGeometry(0.26, 0.05, 0.26), r, {
        at: [e, t - 0.19, n],
      }),
      paint(new ConeGeometry(0.08, 0.1, 4), r, {
        at: [e, t - 0.26, n],
        rot: [Math.PI, Math.PI / 4, 0],
      }),
      ...[-1, 1].flatMap((i) =>
        [-1, 1].map((a) =>
          paint(new BoxGeometry(0.03, 0.38, 0.03), r, {
            at: [e + i * 0.12, t, n + a * 0.12],
          }),
        ),
      ),
    ]),
    glow: mergeParts([
      paint(new BoxGeometry(0.2, 0.33, 0.2), ["lantern", "base"], {
        at: lC,
      }),
    ]),
  };
}
export function dC(e = ["teal", "base"]) {
  let t = ["sand", "light"];
  return {
    body: mergeParts([
      paint(new BoxGeometry(0.07, 0.22, 0.08), ["iron", "base"], {
        at: [-0.045, 0.11, 0],
      }),
      paint(new BoxGeometry(0.07, 0.22, 0.08), ["iron", "base"], {
        at: [0.045, 0.11, 0],
      }),
      paint(new CylinderGeometry(0.095, 0.12, 0.26, 6), e, {
        at: [0, 0.34, 0],
      }),
      paint(new IcosahedronGeometry(0.09, 0), t, {
        at: [0, 0.55, 0],
      }),
      paint(new IcosahedronGeometry(0.095, 0), ["wood-dark", "base"], {
        at: [0, 0.59, -0.02],
        scale: [1, 0.62, 1],
      }),
      paint(new BoxGeometry(0.05, 0.2, 0.05), e, {
        at: [-0.125, 0.35, 0],
        rot: [0, 0, -0.12],
      }),
      paint(new OctahedronGeometry(0.03), t, {
        at: [-0.14, 0.24, 0],
      }),
    ]),
    arm: mergeParts([
      paint(new BoxGeometry(0.05, 0.2, 0.05), e, {
        at: [0, -0.1, 0],
      }),
      paint(new OctahedronGeometry(0.032), t, {
        at: [0, -0.21, 0],
      }),
    ]),
    shoulder: [0.12, 0.45, 0],
  };
}
export function fC() {
  let e = ["cream", "light"];
  let t = 0.22;
  let n = 0.68;
  let r = 1 - t * 2;
  return mergeParts([
    paint(new BoxGeometry(0.9, t, 0.12), e, {
      at: [0, 0.5 - t / 2, 0],
    }),
    paint(new BoxGeometry(0.9, t, 0.12), e, {
      at: [0, -0.39, 0],
    }),
    paint(new BoxGeometry(Math.hypot(n, r) + t * 0.4, t, 0.12), e, {
      rot: [0, 0, Math.atan2(r, n)],
    }),
  ]);
}
export function pC(e, t, n) {
  let r = new CylinderGeometry(1, 1, e, 3);
  r.applyMatrix4(new Matrix4().makeScale(t / (Math.sin(Math.PI / 3) * 2), 1, n / 1.5));
  r.applyMatrix4(
    composeMatrix({
      rot: [-Math.PI / 2, 0, -Math.PI / 2],
    }),
  );
  r.translate(0, n / 3, 0);
  return r;
}
export function mC(e, t, n, r) {
  let i = t.clone().sub(e).normalize();
  let a = Math.abs(i.y) > 0.9 ? new Vector3(1, 0, 0) : new Vector3(0, 1, 0);
  return paint(new BoxGeometry(1, n, n), r, Yy(e, t, a));
}
export function hC(e, t, n, r = 10, i = 4) {
  return paint(new TubeGeometry(e, r, t, i, false), n);
}
var gC = Wt;
var _C = [0, 0, Math.PI / 2];
var vC = [Math.PI / 2, 0, 0];
function yC(e, t, n, r = 10) {
  return [-1, 1].flatMap((i) => {
    let a = [
      paint(new CylinderGeometry(t, t, 0.07, r), ["iron", "base"], {
        at: [e, t, i * gC],
        rot: vC,
      }),
    ];
    if (n) {
      a.push(
        paint(new CylinderGeometry(t * 0.35, t * 0.35, 0.09, 6), ["brass", "base"], {
          at: [e, t, i * (gC + 0.01)],
          rot: vC,
        }),
      );
    }
    return a;
  });
}
function bC(e) {
  let t = Math.sign(e);
  return [
    paint(new BoxGeometry(0.08, 0.16, 0.95), ["roof", "dark"], {
      at: [e, 0.42, 0],
    }),
    ...[-1, 1].map((n) =>
      paint(new CylinderGeometry(0.05, 0.05, 0.14, 6), ["iron", "base"], {
        at: [e + t * 0.1, 0.42, n * 0.3],
        rot: _C,
      }),
    ),
  ];
}
export function xC({ wheels = true } = {}) {
  let t = new LatheGeometry(
    [
      new Vector2(0.11, 0),
      new Vector2(0.09, 0.16),
      new Vector2(0.11, 0.3),
      new Vector2(0.18, 0.42),
      new Vector2(0.18, 0.48),
      new Vector2(0.13, 0.48),
    ],
    8,
  );
  return {
    body: mergeParts([
      paint(roundedBox(2.3, 0.18, 0.62, 0.03), ["iron", "base"], {
        at: [0, 0.36, 0],
      }),
      paint(new BoxGeometry(2.2, 0.05, 0.98), ["wood-dark", "base"], {
        at: [0.05, 0.48, 0],
      }),
      ...[-1, 1].flatMap((e) => [
        paint(new BoxGeometry(2.2, 0.12, 0.03), ["roof", "dark"], {
          at: [0.05, 0.42, e * 0.49],
        }),
        paint(new BoxGeometry(2.2, 0.03, 0.035), ["brass", "base"], {
          at: [0.05, 0.5, e * 0.495],
        }),
      ]),
      paint(new CylinderGeometry(0.33, 0.33, 1.27, 12), ["roof", "base"], {
        at: [0.41, 0.84, 0],
        rot: _C,
      }),
      ...[0, 0.62].map((e) =>
        paint(new CylinderGeometry(0.345, 0.345, 0.05, 12, 1, true), ["brass", "base"], {
          at: [e, 0.84, 0],
          rot: _C,
        }),
      ),
      paint(new CylinderGeometry(0.35, 0.35, 0.3, 12), ["iron", "base"], {
        at: [1.18, 0.84, 0],
        rot: _C,
      }),
      paint(new CylinderGeometry(0.25, 0.25, 0.04, 10), ["iron", "light"], {
        at: [1.34, 0.84, 0],
        rot: _C,
      }),
      paint(new BoxGeometry(0.03, 0.03, 0.16), ["brass", "light"], {
        at: [1.37, 0.84, 0],
      }),
      paint(t, ["iron", "base"], {
        at: [1.05, 1.12, 0],
      }),
      paint(new CylinderGeometry(0.19, 0.19, 0.03, 8, 1, true), ["brass", "base"], {
        at: [1.05, 1.585, 0],
      }),
      paint(new CylinderGeometry(0.125, 0.125, 0.02, 8), ["iron", "dark"], {
        at: [1.05, 1.54, 0],
      }),
      paint(new CylinderGeometry(0.15, 0.18, 0.1, 8), ["brass", "base"], {
        at: [0.6, 1.2, 0],
      }),
      paint(new SphereGeometry(0.15, 8, 3, 0, Math.PI * 2, 0, Math.PI / 2), ["brass", "light"], {
        at: [0.6, 1.25, 0],
      }),
      paint(new SphereGeometry(0.12, 8, 3, 0, Math.PI * 2, 0, Math.PI / 2), ["roof", "base"], {
        at: [0.15, 1.15, 0],
      }),
      paint(new CylinderGeometry(0.025, 0.025, 0.16, 5), ["brass", "light"], {
        at: [-0.12, 1.24, 0],
      }),
      paint(roundedBox(0.75, 0.95, 0.9, 0.04), ["roof", "base"], {
        at: [-0.6, 0.98, 0],
      }),
      paint(new BoxGeometry(0.77, 0.06, 0.92), ["brass", "base"], {
        at: [-0.6, 0.74, 0],
      }),
      ...[-1, 1].flatMap((e) => [
        paint(new BoxGeometry(0.42, 0.36, 0.02), ["brass", "base"], {
          at: [-0.6, 1.2, e * 0.455],
        }),
        paint(new BoxGeometry(0.34, 0.28, 0.02), ["iron", "dark"], {
          at: [-0.6, 1.2, e * 0.465],
        }),
        paint(new BoxGeometry(0.02, 0.24, 0.2), ["iron", "dark"], {
          at: [-0.22, 1.24, e * 0.22],
        }),
      ]),
      paint(roundedBox(0.98, 0.07, 1.1, 0.03), ["iron", "base"], {
        at: [-0.6, 1.49, 0],
      }),
      paint(new BoxGeometry(0.9, 0.06, 0.66), ["iron", "light"], {
        at: [-0.6, 1.55, 0],
      }),
      ...(wheels
        ? [
            ...[-0.55, 0, 0.5].flatMap((e) => yC(e, 0.24, true)),
            ...yC(0.98, 0.13, false, 8),
            ...CC(0.24),
          ]
        : []),
      ...[-1, 1].map((e) =>
        paint(new CylinderGeometry(0.1, 0.1, 0.34, 8), ["iron", "light"], {
          at: [0.98, 0.37, e * 0.47],
          rot: _C,
        }),
      ),
      paint(
        convexHull([
          new Vector3(1.15, 0.36, -0.42),
          new Vector3(1.15, 0.36, 0.42),
          new Vector3(1.15, 0.06, -0.42),
          new Vector3(1.15, 0.06, 0.42),
          new Vector3(1.45, 0.04, -0.16),
          new Vector3(1.45, 0.04, 0.16),
          new Vector3(1.28, 0.3, 0),
        ]),
        ["roof", "dark"],
      ),
      ...bC(1.17),
      ...bC(-1.17),
      paint(roundedBox(0.16, 0.18, 0.18, 0.03), ["iron", "base"], {
        at: [1.3, 1.26, 0],
      }),
    ]),
    glow: mergeParts([
      paint(new CylinderGeometry(0.065, 0.065, 0.03, 8), ["lantern", "base"], {
        at: [1.39, 1.26, 0],
        rot: _C,
      }),
    ]),
  };
}
export var SC = [1.55, 1.26, 0];
function CC(e) {
  return [-1, 1].map((t) =>
    paint(new BoxGeometry(1.1, 0.05, 0.03), ["stone", "light"], {
      at: [-0.025, e, t * (gC + 0.06)],
    }),
  );
}
function wC(e) {
  return [
    paint(roundedBox(1.6, 0.14, 0.62, 0.03), ["iron", "base"], {
      at: [0, 0.33, 0],
    }),
    ...(e ? [-0.48, 0.48].flatMap((e) => yC(e, 0.19, true)) : []),
    ...[-1, 1].flatMap((e) => [
      paint(new BoxGeometry(0.06, 0.14, 0.85), ["roof", "dark"], {
        at: [e * 0.82, 0.36, 0],
      }),
      paint(new BoxGeometry(0.14, 0.05, 0.05), ["iron", "base"], {
        at: [e * 0.9, 0.36, 0],
      }),
    ]),
  ];
}
export function TC(e, { wheels = true } = {}) {
  if (e === 0) {
    return {
      body: mergeParts([
        ...wC(wheels),
        paint(roundedBox(1.66, 0.08, 0.9, 0.02), ["wood-dark", "base"], {
          at: [0, 0.44, 0],
        }),
        ...[0.53, 0.67, 0.81].flatMap((e, t) => [
          ...[-1, 1].map((n) =>
            paint(new BoxGeometry(1.6, 0.12, 0.05), ["wood", t % 2 ? "light" : "base"], {
              at: [0, e, n * 0.43],
            }),
          ),
          ...[-1, 1].map((n) =>
            paint(new BoxGeometry(0.05, 0.12, 0.82), ["wood", t % 2 ? "base" : "light"], {
              at: [n * 0.8, e, 0],
            }),
          ),
        ]),
        ...[-1, 1].flatMap((e) =>
          [-1, 1].map((t) =>
            paint(new BoxGeometry(0.07, 0.44, 0.07), ["wood-dark", "base"], {
              at: [e * 0.8, 0.67, t * 0.43],
            }),
          ),
        ),
        paint(roundedBox(0.42, 0.38, 0.42, 0.03), ["wood", "light"], {
          at: [-0.4, 0.67, 0.05],
          rot: [0, 0.2, 0],
        }),
        paint(roundedBox(0.34, 0.3, 0.34, 0.03), ["wood", "base"], {
          at: [-0.38, 1, 0.02],
          rot: [0, -0.3, 0],
        }),
        paint(new CylinderGeometry(0.17, 0.17, 0.42, 8), ["wood-dark", "light"], {
          at: [0.3, 0.69, -0.12],
        }),
        ...[0.56, 0.82].map((e) =>
          paint(new CylinderGeometry(0.18, 0.18, 0.035, 8, 1, true), ["iron", "base"], {
            at: [0.3, e, -0.12],
          }),
        ),
        paint(tb(17, [0.2, 0.13, 0.17], 10), ["sand", "base"], {
          at: [0.38, 0.6, 0.22],
        }),
      ]),
    };
  }
  let n = [-0.48, 0, 0.48];
  let r = [];
  for (let e of [-0.89, 0.89]) {
    for (let t = 0; t <= 6; t++) {
      let n = -1 + t / 3;
      r.push(new Vector3(e, 1.04 + (1 - n * n) * 0.14, n * 0.5));
    }
    r.push(new Vector3(e, 0.99, -0.5), new Vector3(e, 0.99, 0.5));
  }
  return {
    body: mergeParts([
      ...wC(wheels),
      paint(roundedBox(1.62, 0.58, 0.84, 0.05), ["teal", "base"], {
        at: [0, 0.71, 0],
      }),
      paint(new BoxGeometry(1.64, 0.08, 0.86), ["cream", "base"], {
        at: [0, 0.5, 0],
      }),
      paint(new BoxGeometry(1.64, 0.04, 0.86), ["brass", "base"], {
        at: [0, 0.97, 0],
      }),
      ...[-1, 1].flatMap((e) =>
        n.map((t) =>
          paint(new BoxGeometry(0.36, 0.28, 0.02), ["cream", "base"], {
            at: [t, 0.76, e * 0.425],
          }),
        ),
      ),
      paint(convexHull(r), (e, { normal }) =>
        normal.y > 0.9 ? ["iron", "light"] : ["iron", "base"],
      ),
      ...[-0.4, 0.4].map((e) =>
        paint(new BoxGeometry(0.14, 0.07, 0.14), ["iron", "dark"], {
          at: [e, 1.2, 0],
        }),
      ),
    ]),
    window: mergeParts(
      [-1, 1].flatMap((e) =>
        n.map((t) =>
          paint(new BoxGeometry(0.3, 0.22, 0.03), ["lantern", "base"], {
            at: [t, 0.76, e * 0.432],
          }),
        ),
      ),
    ),
  };
}
export function EC() {
  return mergeParts([
    paint(new CylinderGeometry(1, 1, 0.07, 10), ["iron", "base"], {
      rot: vC,
    }),
    paint(new CylinderGeometry(0.35, 0.35, 0.1, 6), ["brass", "base"], {
      rot: vC,
    }),
    paint(new BoxGeometry(1.7, 0.16, 0.09), ["iron", "light"]),
    paint(new BoxGeometry(0.16, 1.7, 0.09), ["iron", "light"]),
    paint(new BoxGeometry(0.2, 0.2, 0.13), ["brass", "light"], {
      at: [0.55, 0, 0],
    }),
  ]);
}
export function DC() {
  return mergeParts(CC(0));
}
export function OC() {
  return paint(new BoxGeometry(1, 0.05, 0.05), ["iron", "base"]);
}
export function kC() {
  return paint(new IcosahedronGeometry(1, 0), (e) =>
    e % 3 == 0 ? ["cream", "base"] : ["snow", "base"],
  );
}
export var AC = 0.8;
var jC = {
  w: 2.5,
  h: 1.45,
  d: 1.9,
  base: 0.28,
};
var MC = jC.base + jC.h;
var NC = MC + 0.95;
var PC = jC.d / 2;
var FC = -0.45;
var IC = 0.56;
function LC(e, t, n) {
  let r = Math.SQRT1_2;
  return {
    y: NC - e * r + t * r,
    z: n * (e * r + t * r),
  };
}
function RC() {
  let e = [];
  for (let t of [1, -1]) {
    let n = (Math.PI / 4) * t;
    let r = LC(0.82, 0.06, t);
    e.push(
      paint(roundedBox(3, 0.12, 1.64, 0.04), ["roof", "dark"], {
        at: [0, r.y, r.z],
        rot: [n, 0, 0],
      }),
    );
    for (let r = 0; r < 4; r++) {
      let i = LC(0.32 + r * 0.36, 0.15, t);
      e.push(
        paint(new BoxGeometry(3.04, 0.05, 0.38), ["roof", r % 2 ? "base" : "light"], {
          at: [0, i.y, i.z],
          rot: [n - t * 0.12, 0, 0],
        }),
      );
    }
  }
  e.push(
    paint(new BoxGeometry(3.1, 0.17, 0.17), ["wood-dark", "base"], {
      at: [0, NC + 0.1, 0],
      rot: [Math.PI / 4, 0, 0],
    }),
  );
  e.push(
    paint(new CylinderGeometry(1.097, 1.097, jC.w, 3, 1, false, Math.PI / 2), ["cream", "base"], {
      at: [0, MC + 0.317, 0],
      rot: [0, 0, Math.PI / 2],
      scale: [0.577, 1, 1],
    }),
  );
  let t = [0.72, 2.55, -0.45];
  e.push(
    paint(roundedBox(0.42, 1.05, 0.42, 0.04), ["stone", "base"], {
      at: t,
    }),
  );
  e.push(
    paint(new BoxGeometry(0.56, 0.1, 0.56), ["stone", "dark"], {
      at: [t[0], 3.1, t[2]],
    }),
  );
  e.push(
    paint(new CylinderGeometry(0.1, 0.12, 0.2, 6), ["roof", "base"], {
      at: [t[0], 3.25, t[2]],
    }),
  );
  return e;
}
function zC() {
  let e = [];
  let t = ["wood-dark", "base"];
  for (let n of [-1, 1]) {
    for (let r of [-1, 1]) {
      e.push(
        paint(new BoxGeometry(0.16, 1.5, 0.16), t, {
          at: [n * 1.24, 1, r * 0.94],
        }),
      );
    }
    e.push(
      paint(new BoxGeometry(0.12, 0.14, 1.96), t, {
        at: [n * 1.27, MC - 0.03, 0],
      }),
    );
  }
  e.push(
    paint(new BoxGeometry(0.06, 1.25, 0.1), t, {
      at: [-1.265, 1, 0],
      rot: [-0.72, 0, 0],
    }),
  );
  for (let n of [-1, 1]) {
    e.push(
      paint(new BoxGeometry(2.62, 0.14, 0.12), t, {
        at: [0, MC - 0.03, n * 0.97],
      }),
    );
  }
  e.push(
    paint(new BoxGeometry(2.62, 0.12, 0.12), t, {
      at: [0, 0.38, -0.97],
    }),
  );
  e.push(
    paint(new BoxGeometry(0.52, 0.12, 0.12), t, {
      at: [-1.05, 0.38, 0.97],
    }),
  );
  e.push(
    paint(new BoxGeometry(1.42, 0.12, 0.12), t, {
      at: [0.6, 0.38, 0.97],
    }),
  );
  return e;
}
function BC() {
  let e = FC;
  let t = PC;
  return [
    paint(new BoxGeometry(IC, 0.95, 0.04), ["iron", "dark"], {
      at: [e, 0.78, t - 0.005],
    }),
    paint(new BoxGeometry(0.74, 0.1, 0.1), ["wood-dark", "base"], {
      at: [e, 1.3, t + 0.03],
    }),
    paint(new BoxGeometry(0.08, 1, 0.1), ["wood-dark", "base"], {
      at: [-0.78, 0.8, t + 0.03],
    }),
    paint(new BoxGeometry(0.08, 1, 0.1), ["wood-dark", "base"], {
      at: [-0.12, 0.8, t + 0.03],
    }),
    paint(roundedBox(0.84, 0.12, 0.36, 0.03), ["stone", "light"], {
      at: [e, 0.2, t + 0.2],
    }),
    paint(new BoxGeometry(0.9, 0.06, 0.36), ["roof", "base"], {
      at: [e, 1.47, t + 0.17],
      rot: [0.32, 0, 0],
    }),
    paint(new BoxGeometry(0.05, 0.05, 0.3), ["wood-dark", "base"], {
      at: [-0.81, 1.38, t + 0.14],
      rot: [-0.6, 0, 0],
    }),
    paint(new BoxGeometry(0.05, 0.05, 0.3), ["wood-dark", "base"], {
      at: [-0.09000000000000002, 1.38, t + 0.14],
      rot: [-0.6, 0, 0],
    }),
  ];
}
function VC() {
  let e = FC;
  let t = PC;
  return mergeParts([
    paint(new BoxGeometry(IC, 0.95, 0.08), ["wood", "base"], {
      at: [e, 0.78, t + 0.02],
    }),
    paint(new BoxGeometry(0.025, 0.9, 0.02), ["wood", "dark"], {
      at: [-0.5900000000000001, 0.78, t + 0.065],
    }),
    paint(new BoxGeometry(0.025, 0.9, 0.02), ["wood", "dark"], {
      at: [-0.31, 0.78, t + 0.065],
    }),
    paint(new OctahedronGeometry(0.035), ["brass", "base"], {
      at: [-0.27, 0.8, t + 0.08],
    }),
  ]);
}
function HC(e, t) {
  let n = (t, n, r, i = [0, 0, 0]) =>
    paint(
      t,
      n,
      e.clone().multiply(
        composeMatrix({
          at: r,
          rot: i,
        }),
      ),
    );
  let r = [
    n(new BoxGeometry(0.66, 0.66, 0.08), ["wood-dark", "base"], [0, 0, 0.02]),
    n(new BoxGeometry(0.04, 0.5, 0.03), ["wood-dark", "base"], [0, 0, 0.075]),
    n(new BoxGeometry(0.5, 0.04, 0.03), ["wood-dark", "base"], [0, 0, 0.075]),
  ];
  let i = [];
  if (t) {
    r.push(n(new BoxGeometry(0.72, 0.16, 0.18), ["wood", "dark"], [0, -0.42, 0.1]));
    r.push(n(new BoxGeometry(0.64, 0.06, 0.12), ["moss", "base"], [0, -0.32, 0.1]));
    let e = mulberry32(11);
    for (let t = 0; t < 5; t++) {
      i.push(
        n(
          new OctahedronGeometry(0.055 + e() * 0.02),
          [t % 2 ? "sunflower" : "petal", "base"],
          [-0.26 + t * 0.13, -0.27 + e() * 0.04, 0.1 + (e() - 0.5) * 0.05],
        ),
      );
    }
  } else {
    r.push(n(new BoxGeometry(0.78, 0.07, 0.17), ["wood", "base"], [0, -0.36, 0.08]));
  }
  return {
    body: r,
    glass: [n(new BoxGeometry(0.48, 0.48, 0.04), ["lantern", "base"], [0, 0, 0.055])],
    flowers: i,
  };
}
var UC = [-1.02, 1.18, PC + 0.2];
function WC() {
  let [e, t, n] = UC;
  let r = ["iron", "base"];
  return {
    body: [
      paint(new BoxGeometry(0.05, 0.05, 0.22), r, {
        at: [e, t + 0.17, n - 0.1],
      }),
      paint(new BoxGeometry(0.16, 0.03, 0.16), r, {
        at: [e, t + 0.12, n],
      }),
      paint(new BoxGeometry(0.13, 0.03, 0.13), r, {
        at: [e, t - 0.12, n],
      }),
    ],
    glow: [
      paint(new BoxGeometry(0.11, 0.21, 0.11), ["lantern", "base"], {
        at: UC,
      }),
    ],
  };
}
function GC() {
  let e = [];
  let t = [1.4, 0.3, 0.55];
  e.push(
    paint(new CylinderGeometry(0.2, 0.18, 0.5, 8), ["wood", "base"], {
      at: t,
    }),
  );
  for (let n of [-0.14, 0.14]) {
    e.push(
      paint(new CylinderGeometry(0.215, 0.215, 0.04, 8, 1, true), ["iron", "base"], {
        at: [t[0], t[1] + n, t[2]],
      }),
    );
  }
  let n = mulberry32(5);
  for (let [t, r] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ]) {
    e.push(
      paint(tb(20 + t * 3 + r, [0.24, 0.16, 0.22], 10), ["stone", n() < 0.5 ? "light" : "base"], {
        at: [t * 1.4, 0.14, r * 1.08],
      }),
    );
  }
  return e;
}
export function KC(e = 1) {
  let t = HC(
    composeMatrix({
      at: [0.55, 1.08, PC],
    }),
    true,
  );
  let n = HC(
    composeMatrix({
      at: [jC.w / 2, 1.08, -0.1],
      rot: [0, Math.PI / 2, 0],
    }),
    false,
  );
  let r = composeMatrix({
    at: [jC.w / 2 + 0.01, MC + 0.36, 0],
    rot: [0, 0, Math.PI / 2],
  });
  let i = paint(new CylinderGeometry(0.2, 0.2, 0.06, 8), ["wood-dark", "base"], r);
  let a = paint(new CylinderGeometry(0.13, 0.13, 0.08, 8), ["lantern", "base"], r);
  let o = WC();
  let s = new Matrix4().makeScale(e, e, e);
  let c = (e) => e.applyMatrix4(s);
  let l = (t) => [t[0] * e, t[1] * e, t[2] * e];
  return {
    body: c(
      mergeParts([
        paint(roundedBox(2.9, 0.32, 2.3, 0.06), ["stone", "base"], {
          at: [0, 0.12, 0],
        }),
        paint(roundedBox(jC.w, jC.h, jC.d, 0.05), ["cream", "base"], {
          at: [0, jC.base + jC.h / 2, 0],
        }),
        ...zC(),
        ...RC(),
        ...BC(),
        ...t.body,
        ...n.body,
        i,
        ...o.body,
        ...GC(),
      ]),
    ),
    window: c(mergeParts([...t.glass, ...n.glass, a])),
    glow: c(mergeParts(o.glow)),
    flowers: c(mergeParts(t.flowers)),
    door: c(VC()),
    hinge: l([FC - IC / 2, 0, PC + 0.02]),
    chimneyTop: l([0.72, 3.38, -0.45]),
    inside: l([FC, 0.3, PC - 0.3]),
    doorstep: l([-0.37, 0.26, PC + 0.3]),
    glows: qC(e),
  };
}
export function qC(e = 1) {
  let t = (t) => [t[0] * e, t[1] * e, t[2] * e];
  return [
    {
      at: t([0.55, 1.08, PC + 0.45]),
      radius: e * 1.5,
    },
    {
      at: t([jC.w / 2 + 0.45, 1.08, -0.1]),
      radius: e * 1.4,
    },
    {
      at: t([UC[0], UC[1], UC[2] + 0.2]),
      radius: e * 1.5,
    },
  ];
}
function JC(e, t = 0) {
  return (n, { normal }) =>
    normal.y > 0.55 ? [e, "light"] : hash3(n, t, 1) < 0.18 ? [e, "dark"] : [e, "base"];
}
function YC(e, t, n) {
  return [
    paint(nb(new CylinderGeometry(n, t, e, 6, 2), 0.03), ["wood-dark", "base"], {
      at: [0, e / 2, 0],
    }),
    paint(new CylinderGeometry(t, t * 1.7, 0.22, 6), ["wood-dark", "dark"], {
      at: [0, 0.11, 0],
      rot: [0, 0.5, 0],
    }),
  ];
}
export function XC(e = 1) {
  let t = mulberry32(e);
  let n = [
    [[0, 1.95, 0], 0.82, "leaf"],
    [[0.58, 1.72, 0.18], 0.56, "leaf"],
    [[-0.52, 1.78, -0.12], 0.6, "moss"],
    [[0.1, 2.5, -0.08], 0.55, "leaf"],
    [[-0.12, 1.55, 0.52], 0.46, "moss"],
  ];
  return mergeParts([
    ...YC(1.5, 0.2, 0.11),
    paint(new CylinderGeometry(0.035, 0.06, 0.62, 5), ["wood-dark", "base"], {
      at: [0.25, 1.35, 0.05],
      rot: [0, 0, -0.8],
    }),
    paint(new CylinderGeometry(0.035, 0.06, 0.55, 5), ["wood-dark", "base"], {
      at: [-0.22, 1.42, -0.04],
      rot: [0.2, 0, 0.85],
    }),
    ...n.map(([e, n, r], i) =>
      paint(nb(new IcosahedronGeometry(n, 1), n * 0.22), JC(r, i), {
        at: e,
        rot: [t() * 3, t() * 3, t() * 3],
        scale: [1, 0.88, 1],
      }),
    ),
  ]);
}
export function ZC(e = 2, t = 1) {
  let n = mulberry32(e);
  let r = [
    {
      y: 0.95,
      rad: 0.82,
      h: 1,
    },
    {
      y: 1.45,
      rad: 0.66,
      h: 0.9,
    },
    {
      y: 1.9,
      rad: 0.5,
      h: 0.8,
    },
    {
      y: 2.3,
      rad: 0.32,
      h: 0.7,
    },
  ];
  let i = YC(0.75, 0.13, 0.08);
  r.forEach((t, r) => {
    let a = new ConeGeometry(t.rad, t.h, 8, 1);
    let o = a.getAttribute("position");
    for (let t = 0; t < o.count; t++) {
      let n = +o.getX(t).toFixed(4);
      let i = +o.getZ(t).toFixed(4);
      if (o.getY(t) < 0 && Math.hypot(n, i) > 0.01) {
        o.setY(t, o.getY(t) - hash3(n, i, e + r) * 0.14);
      }
    }
    i.push(
      paint(
        a,
        (e, { normal }) =>
          normal.y < -0.5
            ? ["pine", "dark"]
            : [r % 2 ? "pine" : "leaf", normal.y > 0.6 ? "light" : "base"],
        {
          at: [0, t.y, 0],
          rot: [0, n() * Math.PI, 0],
        },
      ),
    );
  });
  let a = mergeParts(i);
  if (t !== 1) {
    a.scale(t, t, t);
  }
  return a;
}
export function QC(e = 3) {
  let t = mulberry32(e);
  return mergeParts(
    [
      [[0, 0.3, 0], 0.42],
      [[0.38, 0.22, 0.1], 0.3],
      [[-0.34, 0.24, -0.06], 0.32],
      [[0.06, 0.5, -0.1], 0.26],
    ].map(([n, r], i) =>
      paint(
        nb(new IcosahedronGeometry(r, +(i === 0)), r * 0.25),
        JC(i % 2 ? "leaf" : "moss", i + e),
        {
          at: n,
          rot: [t() * 3, t() * 3, t() * 3],
        },
      ),
    ),
  );
}
export function $C(e = 4) {
  let t = (t, { normal }) =>
    normal.y > 0.72
      ? ["moss", "base"]
      : hash3(t, e, 2) < 0.4
        ? ["stone", "light"]
        : ["stone", "base"];
  return mergeParts([
    paint(tb(e, [0.85, 0.6, 0.7], 34), t, {
      at: [0, 0.28, 0],
    }),
    paint(tb(e + 1, [0.42, 0.32, 0.36], 20), t, {
      at: [0.82, 0.12, 0.35],
    }),
    paint(tb(e + 2, [0.3, 0.22, 0.28], 14), t, {
      at: [-0.55, 0.08, 0.6],
    }),
  ]);
}
export function ew(e) {
  let t = mulberry32(30 + e);
  let n = e === 0 ? 4 : 3;
  return mergeParts(
    Array.from(
      {
        length: n,
      },
      (r, i) => {
        let a = (i / n) * Math.PI * 2 + t();
        let o = 0.22 + t() * 0.16;
        return paint(
          new ConeGeometry(0.035, o, 3),
          [e ? "moss" : "meadow", i % 2 ? "light" : "base"],
          {
            at: [Math.cos(a) * 0.05, o / 2, Math.sin(a) * 0.05],
            rot: [Math.sin(a) * 0.35, 0, -Math.cos(a) * 0.35],
          },
        );
      },
    ),
  );
}
export function tw(e = 50) {
  let t = mulberry32(e);
  let n = [];
  for (let e = 0; e < 5; e++) {
    let r = (e / 5) * Math.PI * 2 + t() * 0.8;
    let i = 0.42 + t() * 0.3;
    let a = 0.12 + t() * 0.2;
    let o = 0.03 + (i / 2) * Math.sin(a);
    n.push(
      paint(new ConeGeometry(0.028, i, 3), [e % 2 ? "moss" : "meadow", e % 3 ? "base" : "light"], {
        at: [Math.cos(r) * o, (i / 2) * Math.cos(a), Math.sin(r) * o],
        rot: [Math.sin(r) * a, 0, -Math.cos(r) * a],
      }),
    );
  }
  for (let e = 0; e < 2; e++) {
    let e = t() * Math.PI * 2;
    let r = 0.66 + t() * 0.16;
    let [i, a] = [Math.cos(e) * 0.035, Math.sin(e) * 0.035];
    n.push(
      paint(new CylinderGeometry(0.009, 0.013, r, 4, 1, true), ["moss", "base"], {
        at: [i, r / 2, a],
      }),
      paint(new CylinderGeometry(0.03, 0.03, 0.15, 6), ["wood-dark", "base"], {
        at: [i, r - 0.02, a],
      }),
      paint(new ConeGeometry(0.008, 0.08, 3), ["moss", "light"], {
        at: [i, r + 0.09, a],
      }),
    );
  }
  return mergeParts(n);
}
export function nw(e) {
  return mergeParts([
    paint(new CylinderGeometry(0.012, 0.015, 0.24, 3), ["moss", "base"], {
      at: [0, 0.12, 0],
    }),
    paint(new ConeGeometry(0.05, 0.08, 3), ["moss", "light"], {
      at: [0.04, 0.05, 0],
      rot: [0, 0, -0.9],
    }),
    paint(new OctahedronGeometry(0.06), [e, "base"], {
      at: [0, 0.26, 0],
      scale: [1, 0.6, 1],
    }),
    paint(new OctahedronGeometry(0.022), ["sunflower", "light"], {
      at: [0, 0.29, 0],
    }),
  ]);
}
export function rw(e = 40) {
  return paint(
    tb(e, [0.11, 0.06, 0.09], 8),
    (e) => (e % 3 ? ["stone", "light"] : ["stone", "base"]),
    {
      at: [0, 0.02, 0],
    },
  );
}
