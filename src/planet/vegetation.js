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
  Matrix4,
  OctahedronGeometry,
  Quaternion,
  TetrahedronGeometry,
  Vector3,
} from "three";
import { Xa, Ya, eo } from "../camera/framing.js";
import { ra } from "../math/sphere.js";
import { Ro } from "./biomes.js";
import { Oo } from "./config.js";
import { Yo, ds, ps } from "./height.js";
import { li } from "./planetMesh.js";
import { Ai, gi, hi, ki, pi } from "./rocks.js";
import { Hs } from "./stations.js";
import { Js, Ys, ac, heightAt, ic } from "./world.js";
import { mergeParts, paint } from "../three/geometry.js";
import { hash3, mulberry32, nb } from "../three/random.js";
export function jo(e, t, n, r, i = 1) {
  let a = e.clone().normalize();
  let o = typeof i == "number" ? new Vector3(i, i, i) : i;
  return new Matrix4().compose(a.clone().multiplyScalar(n + t), Hs(a, r), o);
}
export function Mo(e, t) {
  return e.clone().applyMatrix4(t);
}
export function No(e, t, n) {
  return e.clone().multiplyScalar(Math.cos(n)).addScaledVector(t, Math.sin(n));
}
export function Po() {
  let e = (e, t, n, r, i) =>
    paint(
      nb(new IcosahedronGeometry(r, 0), r * 0.3),
      (e, { normal }) => [
        "cream",
        normal.y > 0.4 ? "light" : hash3(i, e, 2) < 0.3 ? "dark" : "base",
      ],
      {
        at: [e, t, n],
        rot: [i, i * 2, i * 3],
      },
    );
  let t = [-1, 1].flatMap((e) =>
    [-1, 1].map((t) =>
      paint(new CylinderGeometry(0.035, 0.03, 0.26, 3, 1, true), ["iron", "base"], {
        at: [e * 0.11, 0.13, t * 0.17],
      }),
    ),
  );
  return mergeParts([
    e(0, 0.4, -0.06, 0.27, 1),
    e(0, 0.42, 0.12, 0.24, 2),
    paint(new BoxGeometry(0.15, 0.17, 0.2), ["iron", "base"], {
      at: [0, 0.48, 0.36],
      rot: [0.35, 0, 0],
    }),
    paint(new TetrahedronGeometry(0.06), ["iron", "dark"], {
      at: [0.1, 0.56, 0.3],
      scale: [1.6, 0.5, 0.8],
    }),
    paint(new TetrahedronGeometry(0.06), ["iron", "dark"], {
      at: [-0.1, 0.56, 0.3],
      scale: [1.6, 0.5, 0.8],
    }),
    ...t,
  ]);
}
export function Fo() {
  return mergeParts([
    paint(
      new IcosahedronGeometry(0.16, 0),
      (e, { normal }) => ["cream", normal.y > 0.3 ? "light" : "base"],
      {
        at: [0, 0.08, 0],
        scale: [1, 0.62, 1.35],
      },
    ),
    paint(new ConeGeometry(0.06, 0.14, 3, 1, true), ["cream", "dark"], {
      at: [0, 0.13, -0.22],
      rot: [-1, 0, 0],
    }),
    paint(new IcosahedronGeometry(0.085, 0), ["pine", "base"], {
      at: [0, 0.25, 0.14],
    }),
    paint(new ConeGeometry(0.035, 0.1, 4, 1), ["sunflower", "base"], {
      at: [0, 0.24, 0.26],
      rot: [Math.PI / 2, 0, 0],
    }),
  ]);
}
export var Io = {
  duration: 0.55,
  height: 0.42,
  stretch: 0.16,
  bubble: 1.4,
};
export function Lo(e) {
  if (!(e > 0) || e >= Io.duration) {
    return {
      lift: 0,
      stretch: 1,
    };
  }
  let t = e / Io.duration;
  return {
    lift: Io.height * 4 * t * (1 - t),
    stretch: 1 + Io.stretch * Math.sin(Math.PI * t),
  };
}
var Ro2 = [
  {
    stop: "home",
    along: 0,
    out: -10,
    count: 4,
  },
  {
    stop: "about",
    along: -10,
    out: -14,
    count: 3,
  },
];
function zo(e, t, n) {
  let r = Oo.radius;
  let i = new Vector3()
    .crossVectors(e, Math.abs(e.y) < 0.9 ? new Vector3(0, 1, 0) : new Vector3(1, 0, 0))
    .normalize();
  for (let a = 0; a < 24; a++) {
    let o = hash3(n, t, a) * Math.PI * 2;
    let s = (t === 0 && a === 0 ? 0 : 0.7 + t * 0.35 + a * 0.12) / r;
    let c = e.clone().addScaledVector(i.clone().applyAxisAngle(e, o), s).normalize();
    if (!ic(c) && !(heightAt(c) < 0.2) && !(pi(c) > 0.35)) {
      return c;
    }
  }
  return null;
}
var Bo = null;
export function Vo() {
  if (Bo) {
    return Bo;
  }
  let e = [];
  let t = Oo.radius;
  Ro2.forEach((n, r) => {
    let i = Js.find((e) => e.stop.id === n.stop);
    if (!i) {
      return;
    }
    let a = i.frame.position
      .clone()
      .addScaledVector(i.frame.right, i.side * n.out)
      .addScaledVector(i.frame.forward, n.along)
      .normalize();
    let o = [];
    for (let i = 0; i < n.count; i++) {
      let n = zo(a, i, r * 13 + 5);
      if (!n || o.some((e) => e.distanceTo(n) * t < 0.75)) {
        continue;
      }
      o.push(n);
      let [s, c] = ra(n);
      let l = No(s, c, hash3(r, i, 9) * Math.PI * 2);
      let u = 0.9 + hash3(r, i, 4) * 0.25;
      e.push({
        dir: n,
        scale: u,
        matrix: jo(n, heightAt(n) - 0.03, t, l, u),
      });
    }
  });
  Bo = e;
  return e;
}
function Ho(e, t) {
  return (n, { normal }) =>
    normal.y > 0.5 ? [e, "light"] : hash3(n, t, 1.7) < 0.22 ? [e, "dark"] : [e, "base"];
}
function Uo(e, t, n) {
  return paint(new CylinderGeometry(n, t, e, 5, 1, true), ["wood-dark", "base"], {
    at: [0, e / 2, 0],
  });
}
function Wo(e) {
  let t = mulberry32(101 + e * 17);
  let n = e % 2 ? "moss" : "leaf";
  let r =
    e % 2
      ? [
          [[0, 1.5, 0], 0.72],
          [[0.42, 1.25, 0.12], 0.46],
          [[-0.3, 1.88, -0.1], 0.44],
        ]
      : [
          [[0, 1.42, 0], 0.66],
          [[-0.38, 1.22, 0.2], 0.48],
          [[0.22, 1.84, -0.14], 0.42],
        ];
  return mergeParts([
    Uo(1.15, 0.12, 0.07),
    ...r.map(([r, i], a) =>
      paint(
        nb(new IcosahedronGeometry(i, 0), i * 0.28),
        Ho(a === 1 ? (n === "leaf" ? "moss" : "leaf") : n, a + e * 5),
        {
          at: r,
          rot: [t() * 3, t() * 3, t() * 3],
          scale: [1, 0.86, 1],
        },
      ),
    ),
  ]);
}
export function Go(e) {
  let t = mulberry32(201 + e * 23);
  let n =
    e % 2
      ? [
          {
            y: 0.55,
            rad: 0.62,
            h: 0.95,
          },
          {
            y: 1.12,
            rad: 0.48,
            h: 0.85,
          },
          {
            y: 1.62,
            rad: 0.32,
            h: 0.78,
          },
        ]
      : [
          {
            y: 0.5,
            rad: 0.56,
            h: 1.05,
          },
          {
            y: 1.1,
            rad: 0.42,
            h: 0.95,
          },
          {
            y: 1.65,
            rad: 0.27,
            h: 0.85,
          },
        ];
  let r = [Uo(0.45, 0.09, 0.06)];
  n.forEach((n, i) => {
    let a = new ConeGeometry(n.rad, n.h, 6, 1);
    let o = a.getAttribute("position");
    for (let t = 0; t < o.count; t++) {
      let n = +o.getX(t).toFixed(4);
      let r = +o.getZ(t).toFixed(4);
      if (o.getY(t) < 0 && Math.hypot(n, r) > 0.01) {
        o.setY(t, o.getY(t) - hash3(n, r, e * 3 + i) * 0.12);
      }
    }
    r.push(
      paint(
        a,
        (e, { normal }) =>
          normal.y < -0.5
            ? ["pine", "dark"]
            : [i % 2 ? "leaf" : "pine", normal.y > 0.55 ? "light" : "base"],
        {
          at: [0, n.y + n.h / 2, 0],
          rot: [0, t() * Math.PI, 0],
        },
      ),
    );
  });
  return mergeParts(r);
}
function Ko() {
  return mergeParts([
    Uo(0.6, 0.08, 0.05),
    paint(nb(new IcosahedronGeometry(0.4, 0), 0.1), Ho("leaf", 31), {
      at: [0, 1.45, 0],
      scale: [1, 2.3, 1],
      rot: [0, 0.4, 0],
    }),
  ]);
}
function qo(e) {
  let t = mulberry32(301 + e * 11);
  let n = e % 2 ? "leaf" : "moss";
  return mergeParts([
    paint(nb(new IcosahedronGeometry(0.38, 0), 0.1), Ho(n, 40 + e), {
      at: [0, 0.26, 0],
      rot: [t() * 3, t() * 3, t() * 3],
      scale: [1, 0.85, 1],
    }),
    paint(nb(new IcosahedronGeometry(0.26, 0), 0.07), Ho(n === "moss" ? "leaf" : "moss", 44 + e), {
      at: [0.3, 0.2, 0.08],
      rot: [t() * 3, t() * 3, t() * 3],
    }),
  ]);
}
function Jo(e = false) {
  let t = mulberry32(e ? 411 : 401);
  return mergeParts(
    Array.from(
      {
        length: 3,
      },
      (n, r) => {
        let i = (r / 3) * Math.PI * 2 + t();
        let a = 0.22 + t() * 0.14;
        let o = e
          ? [r % 2 ? "sand" : "meadow", r % 2 ? "dark" : "light"]
          : [r % 2 ? "moss" : "meadow", r === 2 ? "light" : "base"];
        return paint(new ConeGeometry(0.04, a, 3, 1, true), o, {
          at: [Math.cos(i) * 0.05, a / 2, Math.sin(i) * 0.05],
          rot: [Math.sin(i) * 0.32, 0, -Math.cos(i) * 0.32],
        });
      },
    ),
  );
}
function Yo2() {
  return mergeParts([
    ...[
      [[0, 0, 0], "petal"],
      [[0.09, 0, 0.06], "sunflower"],
      [[-0.07, 0, 0.08], "cream"],
    ].flatMap(([[e, , t], n], r) => {
      let i = 0.22 + r * 0.05;
      return [
        paint(new ConeGeometry(0.012, i, 3, 1, true), ["moss", "base"], {
          at: [e, i / 2, t],
        }),
        paint(new OctahedronGeometry(0.05), [n, "light"], {
          at: [e, i + 0.02, t],
          scale: [1, 0.6, 1],
        }),
      ];
    }),
    paint(new ConeGeometry(0.045, 0.12, 3, 1, true), ["moss", "light"], {
      at: [0.03, 0.05, -0.04],
      rot: [0.3, 0, -0.6],
    }),
  ]);
}
export function Xo() {
  let e = mulberry32(501);
  let t = [];
  for (let n = 0; n < 4; n++) {
    let r = (n / 4) * Math.PI * 2 + e() * 0.8;
    let i = 0.45 + e() * 0.28;
    let a = 0.12 + e() * 0.2;
    let o = 0.03 + (i / 2) * Math.sin(a);
    t.push(
      paint(
        new ConeGeometry(0.03, i, 3, 1, true),
        [n % 2 ? "moss" : "meadow", n % 3 ? "base" : "light"],
        {
          at: [Math.cos(r) * o, (i / 2) * Math.cos(a), Math.sin(r) * o],
          rot: [Math.sin(r) * a, 0, -Math.cos(r) * a],
        },
      ),
    );
  }
  for (let n = 0; n < 2; n++) {
    let n = e() * Math.PI * 2;
    let r = 0.66 + e() * 0.14;
    let [i, a] = [Math.cos(n) * 0.04, Math.sin(n) * 0.04];
    t.push(
      paint(new CylinderGeometry(0.01, 0.013, r, 3, 1, true), ["moss", "base"], {
        at: [i, r / 2, a],
      }),
      paint(new OctahedronGeometry(0.035), ["wood-dark", "base"], {
        at: [i, r - 0.03, a],
        scale: [1, 2.2, 1],
      }),
    );
  }
  return mergeParts(t);
}
export function Zo(e) {
  switch (e) {
    case "round0":
      return Wo(0);
    case "round1":
      return Wo(1);
    case "pine":
      return Go(0);
    case "poplar":
      return Ko();
    case "bush":
      return qo(0);
    case "grass":
      return Jo();
    case "beachGrass":
      return Jo(true);
    case "flowers":
      return Yo2();
  }
}
export var Qo = ["round0", "round1", "pine", "poplar"];
export var $o = [...Qo, "bush", "grass", "beachGrass", "flowers"];
var es = [16 / 9, 4 / 3, 9 / 19.5];
var ts = {
  camera: 1.6,
  margin: 0.06,
};
var ns = new Vector3();
var rs = new Vector3();
function is(e, t, n, r) {
  let i = Math.min(r, Math.max(0, ns.copy(e).sub(t).dot(n)));
  return ns.copy(t).addScaledVector(n, i).distanceTo(e);
}
function as(e, t, n, r) {
  let i = t.clone().invert();
  let a = Math.tan((n.fov * Math.PI) / 360);
  let o = new Vector3(1, 0, 0).applyQuaternion(t);
  let s = (t, r) => {
    r.copy(t).sub(e).applyQuaternion(i);
    let o = -r.z;
    return r.set(r.x / Math.max(o, 0.001) / (a * n.aspect), r.y / Math.max(o, 0.001) / a, o);
  };
  let c = {
    x0: Infinity,
    x1: -Infinity,
    y0: Infinity,
    y1: -Infinity,
    far: 0,
  };
  let l = new Vector3();
  for (let e of r) {
    s(e, l);
    c.x0 = Math.min(c.x0, l.x);
    c.x1 = Math.max(c.x1, l.x);
    c.y0 = Math.min(c.y0, l.y);
    c.y1 = Math.max(c.y1, l.y);
    c.far = Math.max(c.far, l.z);
  }
  let u = ts.margin;
  let d = [new Vector3(), new Vector3(), new Vector3(), new Vector3()];
  return {
    blocks(t, n, r, i) {
      if (t.distanceTo(e) > c.far + i + 4) {
        return false;
      }
      if (is(e, t, n, r) < i + ts.camera) {
        return true;
      }
      let a = rs.copy(t).addScaledVector(n, r * 0.6);
      s(t, d[0]);
      s(rs.copy(t).addScaledVector(n, r), d[1]);
      s(
        a
          .copy(t)
          .addScaledVector(n, r * 0.6)
          .addScaledVector(o, i),
        d[2],
      );
      s(
        a
          .copy(t)
          .addScaledVector(n, r * 0.6)
          .addScaledVector(o, -i),
        d[3],
      );
      let l = Math.min(...d.map((e) => e.z));
      if (l <= 0.05 || l > c.far) {
        return false;
      }
      let f = Math.min(...d.map((e) => e.x));
      let p = Math.max(...d.map((e) => e.x));
      let m = Math.min(...d.map((e) => e.y));
      let h = Math.max(...d.map((e) => e.y));
      return p > c.x0 - u && f < c.x1 + u && h > c.y0 - u && m < c.y1 + u;
    },
  };
}
var os = null;
function ss() {
  if (os) {
    return os;
  }
  let e = {
    heightAt: heightAt,
    radius: Oo.radius,
    obstacles: Ai(ki()),
  };
  os = Js.flatMap((t) => {
    let n = ac(t.stop.id);
    let r = Xa(t, n).corners;
    return es.map((i) => {
      let a = {
        aspect: i,
        fov: Ya(i),
      };
      let o = eo(t, a, e, undefined, n);
      return as(o.position, o.quaternion, a, r);
    });
  });
  return os;
}
var V = {
  trackClear: 3.4,
  bushClear: 3.1,
  treeSlope: 0.55,
  pineSlope: 0.95,
  bushSlope: 0.7,
  smallSlope: 0.9,
  room: {
    tree: 0.5,
    bush: 0.36,
    grass: 0.12,
    flowers: 0.18,
  },
  treeRadius: 0.75,
  treeHeight: 2.5,
  swampWet: 0.1,
  beach: Yo.shore + 0.04,
  verge: 0.35,
};
var cs = {
  meadow: {
    tree: 0.03,
    grove: 0.6,
    bush: 0.05,
    grass: 0.4,
    flowers: 0.14,
  },
  campus: {
    tree: 0.06,
    grove: 0,
    bush: 0.08,
    grass: 0.22,
    flowers: 0.26,
  },
  swamp: {
    tree: 0.06,
    grove: 0,
    bush: 0.05,
    grass: 0.32,
    flowers: 0,
  },
  rocky: {
    tree: 0.16,
    grove: 0.2,
    bush: 0.07,
    grass: 0.12,
    flowers: 0.02,
  },
  snowy: {
    tree: 0.26,
    grove: 0.25,
    bush: 0.04,
    grass: 0.1,
    flowers: 0,
  },
  sand: {
    tree: 0,
    grove: 0,
    bush: 0.03,
    grass: 0.22,
    flowers: 0,
  },
  range: {
    tree: 0.2,
    grove: 0.3,
    bush: 0.05,
    grass: 0.12,
    flowers: 0.02,
  },
};
var ls = (e, t, n) => {
  let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
  return r * r * (3 - r * 2);
};
function us(e) {
  return ls(0.05, 0.5, ps(e) * 0.65 + ds(e) * 0.45);
}
var ds2 = class {
  cells = new Map();
  key = (e, t = 0, n = 0, r = 0) =>
    `${Math.floor(e.x * 24) + t},${Math.floor(e.y * 24) + n},${Math.floor(e.z * 24) + r}`;
  fits(e, t) {
    for (let n = -1; n <= 1; n++) {
      for (let r = -1; r <= 1; r++) {
        for (let i = -1; i <= 1; i++) {
          for (let a of this.cells.get(this.key(e, n, r, i)) ?? []) {
            if (a.dir.distanceTo(e) * Oo.radius < a.room + t) {
              return false;
            }
          }
        }
      }
    }
    return true;
  }
  add(e, t) {
    let n = this.key(e);
    let r = this.cells.get(n) ?? [];
    r.push({
      dir: e,
      room: t,
    });
    this.cells.set(n, r);
  }
};
var fs = new Quaternion();
var ps2 = new Vector3();
function ms(e, t, n, r) {
  let i = e.clone().normalize();
  fs.copy(hi(i, t));
  return new Matrix4().compose(
    i.clone().multiplyScalar(Oo.radius + heightAt(i) - r),
    fs,
    ps2.set(n, n, n),
  );
}
function hs(e, t, n) {
  let r = Ro.length;
  let i = -1;
  let a = 0.5;
  for (let n = 0; n < r; n++) {
    let o = e[t * r + n];
    if (o > a) {
      a = o;
      i = n;
    }
  }
  if (i >= 0) {
    return Ro[i].id;
  } else if (n > 0.45) {
    return "range";
  } else {
    return "meadow";
  }
}
function gs(e, t, n) {
  let r = e.clone().multiplyScalar(Oo.radius + heightAt(e));
  return n.some((n) => n.blocks(r, e, V.treeHeight * t, V.treeRadius * t));
}
function _s() {
  let { dirs, elevation, mountain, weights, cliff } = li();
  let a = Oo.radius;
  let o = new ds2();
  for (let e of ki()) {
    o.add(e.dir, e.size * 0.38);
  }
  for (let e of Vo()) {
    o.add(e.dir, 0.55);
  }
  let s = ss();
  let c = [];
  let l = new Vector3();
  let u = (e, t, n, r, i, a, s, l) => {
    if (!ic(t) && !(Ys.trackDistance(t) < s) && !!o.fits(t, r * n) && !(pi(t) > l)) {
      o.add(t, r * n);
      c.push({
        kind: e,
        dir: t,
        scale: n,
        matrix: ms(t, hash3(i, 3.3, 1.9) * Math.PI * 2, n, a),
      });
    }
  };
  let d = (e, t, n) => {
    let [r, i] = ra(l);
    return l
      .clone()
      .addScaledVector(r, ((hash3(e, t, 1.1) - 0.5) * 2 * n) / a)
      .addScaledVector(i, ((hash3(e, t, 2.7) - 0.5) * 2 * n) / a)
      .normalize();
  };
  let f = [];
  for (let a = 0; a < elevation.length; a++) {
    let o = elevation[a];
    if (o < 0.02 || cliff[a] > 0.5) {
      continue;
    }
    let s = hs(weights, a, mountain[a]);
    if (
      (s !== "swamp" || !(o < V.swampWet)) &&
      !(o > (s === "snowy" ? Yo.snow - 0.35 : Yo.peakSnow - 0.35))
    ) {
      l.fromArray(dirs, a * 3);
      f.push({
        v: a,
        biome: s,
        beach: o < V.beach || s === "sand",
        grove: cs[s].grove > 0 ? us(l) : 0,
      });
    }
  }
  for (let { v, biome, beach, grove } of f) {
    let o = cs[biome];
    if (!beach) {
      for (let i = 0; i < 2; i++) {
        if (
          hash3(v, 1.3 + i, 4.1) >=
          (i === 0 ? o.tree : 0) + o.grove * grove * (i === 0 ? 1 : 0.6)
        ) {
          continue;
        }
        l.fromArray(dirs, v * 3);
        let c = d(v, 1 + i * 10, 0.3);
        let f = hash3(v, 5.1 + i, 0.7);
        let p = biome === "rocky" || biome === "snowy" || biome === "range" || elevation[v] > 1.4;
        let m = p ? "pine" : f < 0.22 ? "poplar" : f < 0.62 ? "round0" : "round1";
        let h = 0.62 + hash3(v, 6.2 + i, 2.4) * 0.32 + grove * 0.12;
        if (!gs(c, h, s)) {
          u(
            m,
            c,
            h,
            V.room.tree,
            v * 2 + i,
            0.08 + h * 0.06,
            V.trackClear,
            p ? V.pineSlope : V.treeSlope,
          );
        }
      }
    }
  }
  Js.forEach((e, t) => {
    gi(e.pad, e.frame.forward, a, V.verge, 0.8).forEach((e, n) => {
      if (heightAt(e) < V.beach) {
        return;
      }
      let r = t * 97 + n;
      if (hash3(r, 2.2, 0.4) < 0.45) {
        u("bush", e, 0.7 + hash3(r, 3, 3) * 0.3, V.room.bush, r, 0.05, V.bushClear, V.bushSlope);
      } else {
        u("flowers", e, 0.9 + hash3(r, 4, 4) * 0.3, V.room.flowers, r, 0.02, 0, V.smallSlope);
      }
    });
  });
  for (let { v, biome, grove } of f) {
    if (hash3(v, 2.9, 8.3) >= cs[biome].bush + grove * 0.12) {
      continue;
    }
    l.fromArray(dirs, v * 3);
    let i = 0.75 + hash3(v, 7.4, 1.2) * 0.45;
    u("bush", d(v, 2, 0.24), i, V.room.bush, v + 0.5, 0.05, V.bushClear, V.bushSlope);
  }
  for (let { v, biome, beach } of f) {
    if (!beach) {
      l.fromArray(dirs, v * 3);
      if (
        !(
          hash3(v, 4.4, 9.9) >=
          cs[biome].flowers * ls(-0.2, 0.4, ps(l.clone().multiplyScalar(1.7)))
        )
      ) {
        u(
          "flowers",
          d(v, 6, 0.24),
          0.85 + hash3(v, 1.6, 7.7) * 0.35,
          V.room.flowers,
          v * 5,
          0.02,
          0,
          V.smallSlope,
        );
      }
    }
  }
  for (let { v, biome, beach } of f) {
    for (let i = 0; i < 2; i++) {
      if (hash3(v, 3.7 + i, 6.6) >= cs[biome].grass * (beach ? 0.7 : 1)) {
        continue;
      }
      l.fromArray(dirs, v * 3);
      let a = 0.8 + hash3(v, 9.3 + i, 5.5) * 0.5;
      u(
        beach ? "beachGrass" : "grass",
        d(v, 3 + i, 0.26),
        a,
        V.room.grass,
        v * 3 + i,
        0.02,
        0,
        V.smallSlope,
      );
    }
  }
  return c;
}
var vs = null;
function ys() {
  vs ??= _s();
  return vs;
}
export function bs(e = ys()) {
  let t = {};
  for (let n of e) {
    (t[n.kind] ??= []).push(n.matrix);
  }
  return t;
}
