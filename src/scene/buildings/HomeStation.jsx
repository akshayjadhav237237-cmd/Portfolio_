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
import { useEffect, useMemo, useRef } from "react";
import {
  BoxGeometry,
  CylinderGeometry,
  Matrix4,
  OctahedronGeometry,
  PlaneGeometry,
  Quaternion,
  Vector3,
} from "three";
import { content } from "../../content/content.js";
import { lC, uC } from "../../models/props.js";
import { Nc, jc } from "./glow.js";
import { Fu, Iu, Lu, Pu, Ru, W, zu } from "../canvasText.js";
import { an, useJourney } from "../../state/journey.js";
import { composeMatrix, mergeParts, paint, roundedBox, toFaceted } from "../../three/geometry.js";
import { windUniforms } from "../../three/wind.js";
function Ad(e, t = 12) {
  return e.toUpperCase().slice(0, t).padEnd(t, " ");
}
var jd = (e) => content.stops.find((t) => t.id === e).boardName;
export function Md(e) {
  if (e.destination) {
    return {
      now: Ad(content.ui.board.departing),
      next: Ad(jd(e.destination)),
    };
  } else {
    return {
      now: Ad(jd(e.currentStop)),
      next: Ad(jd(an(e, 1))),
    };
  }
}
export var Nd = (e) => e * 0.035;
var Pd = 0.14;
var Fd = 2.05;
var Id = {
  y: 1.72,
  z: 0.88,
};
var Ld = 1.05;
var Rd = 0.6;
var zd = -0.62;
var Bd = {
  w: 1.6,
  h: 0.26,
  at: [0, 2.5, 0.045],
};
var Vd = {
  w: 1.08,
  h: 0.36,
  at: [0, 1.33, 0.645],
};
var Hd = (() => {
  let e = Math.round((Bd.h * 512) / Bd.w);
  let t = Math.round((Vd.h * 512) / Vd.w);
  return {
    width: 512,
    height: 256,
    sign: {
      y: 0,
      h: e,
    },
    board: {
      y: e,
      h: t,
    },
  };
})();
function Ud(e, t, n, r) {
  let i = toFaceted(new PlaneGeometry(e, t));
  i.applyMatrix4(
    composeMatrix({
      at: n,
    }),
  );
  let o = i.getAttribute("uv");
  let s = 1 - r.y / Hd.height;
  let c = 1 - (r.y + r.h) / Hd.height;
  for (let e = 0; e < o.count; e++) {
    o.setY(e, c + o.getY(e) * (s - c));
  }
  return i;
}
var Wd = {
  at: [-1.12, Pd, 0.78],
  scale: 0.62,
};
var Gd = {
  pole: [1.15, Fd, 0],
  top: 2.72,
  length: 0.42,
  height: 0.26,
};
function Kd() {
  let e = ["wood", "base"];
  let t = ["wood-dark", "base"];
  let n = [
    paint(
      roundedBox(2.5, Pd, 1.8, 0.04),
      (e, { normal }) => (normal.y > 0.7 ? ["wood", "light"] : ["wood", "dark"]),
      {
        at: [0, Pd / 2, 0],
      },
    ),
    paint(new BoxGeometry(2.2, 1.5, 0.1), e, {
      at: [0, 0.89, zd],
    }),
    ...[-0.8, -0.4, 0, 0.4, 0.8].map((e) =>
      paint(new BoxGeometry(0.05, 1.5, 0.03), t, {
        at: [e, 0.89, -0.5549999999999999],
      }),
    ),
    ...[-1, 1].map((t) =>
      paint(new BoxGeometry(0.1, 1.5, 0.66), e, {
        at: [t * Ld, 0.89, -0.29],
      }),
    ),
    ...[-1, 1].map((e) =>
      paint(new BoxGeometry(0.1, 1.56, 0.1), t, {
        at: [e * Ld, 0.92, Rd],
      }),
    ),
    paint(new BoxGeometry(2.3, 0.1, 0.1), t, {
      at: [0, 1.67, Rd],
    }),
    paint(new BoxGeometry(2.3, 0.1, 0.1), t, {
      at: [0, 1.67, zd],
    }),
    paint(new BoxGeometry(1, 0.06, 0.3), ["wood", "light"], {
      at: [0, 0.5, -0.38],
    }),
    paint(new BoxGeometry(1, 0.2, 0.05), e, {
      at: [0, 0.74, -0.52],
      rot: [-0.12, 0, 0],
    }),
    ...[-0.42, 0.42].map((e) =>
      paint(new BoxGeometry(0.06, 0.34, 0.26), t, {
        at: [e, 0.31000000000000005, -0.38],
      }),
    ),
  ];
  let r = Id.z;
  let i = Fd - Id.y;
  let a = Math.atan2(i, r);
  let o = Math.hypot(r, i) + 0.05;
  for (let e of [1, -1]) {
    n.push(
      paint(roundedBox(2.6, 0.08, o, 0.025), ["roof", e > 0 ? "base" : "dark"], {
        at: [0, (Fd + Id.y) / 2 + 0.04, (e * r) / 2],
        rot: [e * a, 0, 0],
      }),
    );
  }
  n.push(
    paint(new BoxGeometry(2.64, 0.08, 0.14), t, {
      at: [0, 2.11, 0],
    }),
  );
  n.push(
    paint(new BoxGeometry(2.62, 0.09, 0.03), ["cream", "light"], {
      at: [0, Id.y - 0.04, Id.z + 0.03],
    }),
  );
  return n;
}
function qd() {
  let e = ["wood-dark", "base"];
  let t = ["iron", "base"];
  let [n, r, i] = Bd.at;
  let [a, o, s] = Vd.at;
  return [
    ...[-0.62, 0.62].map((t) =>
      paint(new BoxGeometry(0.05, 0.3, 0.05), e, {
        at: [t, 2.25, 0],
      }),
    ),
    paint(roundedBox(Bd.w + 0.1, Bd.h + 0.08, 0.07, 0.02), e, {
      at: [n, r, i - 0.04],
    }),
    ...[-0.4, 0.4].map((e) =>
      paint(new BoxGeometry(0.025, 0.12, 0.025), t, {
        at: [e, o + Vd.h / 2 + 0.09, s - 0.04],
      }),
    ),
    paint(roundedBox(Vd.w + 0.08, Vd.h + 0.08, 0.07, 0.02), t, {
      at: [a, o, s - 0.04],
    }),
  ];
}
function Jd() {
  let [e, t, n] = Gd.pole;
  let r = Gd.top - t;
  return [
    paint(new CylinderGeometry(0.022, 0.03, r, 6), ["iron", "base"], {
      at: [e, t + r / 2, n],
    }),
    paint(new OctahedronGeometry(0.045), ["brass", "light"], {
      at: [e, Gd.top + 0.03, n],
    }),
  ];
}
function Yd() {
  let { length, height } = Gd;
  let n = (e) => Math.abs(e) < height / 6;
  return paint(
    new BoxGeometry(height, length, 0.012, 1, 6, 1),
    (e, { centroid }) => (n(centroid.x) ? ["cream", "light"] : ["roof", "base"]),
    {
      at: [0, length / 2, 0],
    },
  );
}
function Xd() {
  let e = uC();
  let t = composeMatrix({
    at: Wd.at,
    scale: [Wd.scale, Wd.scale, Wd.scale],
  });
  e.body.applyMatrix4(t);
  e.glow.applyMatrix4(t);
  let [n, r, i] = Wd.at;
  let a = Wd.scale;
  return {
    body: mergeParts([...Kd(), ...qd(), ...Jd(), e.body]),
    glow: e.glow,
    faces: mergeParts([Ud(Bd.w, Bd.h, Bd.at, Hd.sign), Ud(Vd.w, Vd.h, Vd.at, Hd.board)]),
    flag: Yd(),
    flagAt: [Gd.pole[0], Gd.top - Gd.height / 2 - 0.02, Gd.pole[2]],
    lamp: {
      at: [n + lC[0] * a, r + lC[1] * a, i + lC[2] * a],
      radius: 2.2,
    },
  };
}
var Zd = content.stops.find((e) => e.id === "home").title;
function Qd(e) {
  let { ctx } = e;
  let { y, h } = Hd.sign;
  let i = Hd.width;
  ctx.fillStyle = W("cream", "light");
  ctx.fillRect(0, y, i, h);
  ctx.strokeStyle = W("wood", "base");
  ctx.lineWidth = 4;
  ctx.strokeRect(6, y + 6, i - 12, h - 12);
  ctx.fillStyle = W("wood-dark", "base");
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  Ru(ctx, Zd, i / 2, y + h / 2 + 2, i - 48, Math.round(h * 0.56), 700, Pu.title);
}
function $d(e, t) {
  let { ctx } = e;
  let { y, h } = Hd.board;
  let a = Hd.width;
  ctx.fillStyle = W("iron", "dark");
  ctx.fillRect(0, y, a, h);
  let o = (h - 30) / 2;
  let s = t.now.length;
  let c = (a - 20 - 74) / s;
  [
    [content.ui.board.now, t.now],
    [content.ui.board.next, t.next],
  ].forEach(([e, t], i) => {
    let a = y + 10 + i * (o + 10);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = W("sunflower", "base");
    Ru(ctx, e, 12, a + o / 2, 64, 22, 600, Pu.mono);
    ctx.textAlign = "center";
    for (let e = 0; e < s; e++) {
      let r = 84 + e * c;
      ctx.fillStyle = W("iron", "base");
      zu(ctx, r + 1.5, a, c - 3, o, 4);
      ctx.fill();
      ctx.fillStyle = W("iron", "light");
      ctx.fillRect(r + 1.5, a + 2, c - 3, o / 2 - 2);
      ctx.fillStyle = W("iron", "dark");
      ctx.fillRect(r + 1.5, a + o / 2 - 0.5, c - 3, 1.5);
      ctx.fillStyle = W("cream", "light");
      ctx.font = `700 ${Math.round(o * 0.62)}px ${Pu.mono}`;
      ctx.fillText(t[e] ?? " ", r + c / 2, a + o / 2 + 2);
    }
  });
}
function ef(e) {
  let t = windUniforms.uWindDir.value.clone();
  let n = t
    .addScaledVector(e.up, -t.dot(e.up))
    .applyQuaternion(e.quaternion.clone().invert())
    .setY(0);
  let r = n.lengthSq() > 0.000001 ? n.normalize() : new Vector3(1, 0, 0);
  let i = new Vector3(0, 1, 0);
  return new Quaternion().setFromRotationMatrix(
    new Matrix4().makeBasis(i, r, new Vector3().crossVectors(i, r)),
  );
}
export function HomeStation({ spot, look, rt }) {
  let rRef = useRef(null);
  let i = useMemo(() => Xd(), []);
  let a = useMemo(() => Fu(Hd.width, Hd.height), []);
  let o = useMemo(() => look.plain(a.texture, 0.3), [look, a]);
  let s = look.flutter({
    length: Gd.length,
    amount: 0.05,
  });
  let c = useMemo(() => ef(spot), [spot]);
  jc([i.body, i.glow, i.faces, i.flag, a.texture, o]);
  Nc(rt, rRef, [i.lamp]);
  useEffect(() => {
    let e = "";
    let t = (t = false) => {
      let n = Md(useJourney.getState());
      let r = n.now + n.next;
      if (t || r !== e) {
        e = r;
        $d(a, n);
        Iu(a);
      }
    };
    let n = () => {
      Qd(a);
      t(true);
    };
    n();
    Lu(n);
    return useJourney.subscribe(() => t());
  }, [a]);
  return (
    <group ref={rRef}>
      <mesh geometry={i.body} material={look.body} castShadow={true} receiveShadow={true} />
      <mesh geometry={i.glow} material={look.glow} />
      <mesh geometry={i.faces} material={o} receiveShadow={true} />
      <mesh geometry={i.flag} material={s} position={i.flagAt} quaternion={c} />
    </group>
  );
}
