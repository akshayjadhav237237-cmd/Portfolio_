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
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import {
  BoxGeometry,
  Color,
  Matrix4,
  PlaneGeometry,
  Quaternion,
  RepeatWrapping,
  Vector3,
} from "three";
import { Nc, jc } from "./glow.js";
import { Bu, Fu, Gu, Hu, Iu, Lu, Pu, Uu, Vu, W, Wu, zu } from "../canvasText.js";
import {
  composeMatrix,
  mergeParts,
  paint,
  roundedBox,
  swatchColour,
  toFaceted,
} from "../../three/geometry.js";
import { mulberry32 } from "../../three/random.js";
function Ku() {
  let e = [
    paint(
      roundedBox(1.5, Bu, 1.5, 0.03),
      (e, { normal }) => (normal.y > 0.7 ? ["stone", "light"] : ["stone", "base"]),
      {
        at: [0, Bu / 2, 0],
      },
    ),
  ];
  let t = [];
  Vu.forEach((n, r) => {
    let i = r > 0;
    e.push(
      paint(new BoxGeometry(n.w, n.h, n.w), i ? ["teal", "dark"] : ["stone", "light"], {
        at: [0, n.y0 + n.h / 2, 0],
      }),
    );
    e.push(
      paint(
        roundedBox(n.w + 0.08, 0.06, n.w + 0.08, 0.02),
        r === 2 ? ["brass", "base"] : ["stone", "light"],
        {
          at: [0, n.y0 + n.h + 0.03, 0],
        },
      ),
    );
    if (!i) {
      return;
    }
    let a = r === 1 ? [0.3, 0.68, 1.06] : [0.3];
    for (let r = 0; r < 4; r++) {
      let i = (r * Math.PI) / 2;
      let o = n.w / 2 + 0.006;
      for (let e of a) {
        t.push(
          paint(new BoxGeometry(n.w - 0.16, 0.12, 0.02), ["lantern", "base"], {
            at: [Math.sin(i) * o, n.y0 + e, Math.cos(i) * o],
            rot: [0, i, 0],
          }),
        );
      }
      for (let t of [-0.25, 0.25]) {
        let r = t * (n.w - 0.16);
        e.push(
          paint(new BoxGeometry(0.03, n.h - 0.12, 0.03), ["brass", "base"], {
            at: [
              Math.sin(i) * (o + 0.01) + Math.cos(i) * r,
              n.y0 + n.h / 2,
              Math.cos(i) * (o + 0.01) - Math.sin(i) * r,
            ],
            rot: [0, i, 0],
          }),
        );
      }
    }
  });
  return {
    body: e,
    glass: t,
  };
}
function qu() {
  let e = Vu[0].w / 2;
  let [t, n, r] = Uu.at;
  return {
    body: [
      paint(new BoxGeometry(0.46, 0.62, 0.03), ["brass", "base"], {
        at: [0, 0.43, e + 0.012],
      }),
      paint(new BoxGeometry(0.56, 0.04, 0.24), ["brass", "base"], {
        at: [0, 0.8, e + 0.12],
      }),
      paint(roundedBox(Uu.w + 0.08, Uu.h + 0.08, 0.06, 0.015), ["iron", "base"], {
        at: [t, n, r - 0.035],
      }),
      ...[-1, 1].flatMap((t) =>
        [0.55, 1.05].map((n) =>
          paint(new BoxGeometry(0.03, 0.3, 0.42), ["stone", "base"], {
            at: [t * (e + 0.01), Bu + n, 0],
          }),
        ),
      ),
    ],
    glass: [
      paint(new BoxGeometry(0.36, 0.54, 0.02), ["lantern", "base"], {
        at: [0, 0.4, e + 0.03],
      }),
      ...[-1, 1].flatMap((t) =>
        [0.55, 1.05].map((n) =>
          paint(new BoxGeometry(0.02, 0.22, 0.34), ["lantern", "base"], {
            at: [t * (e + 0.025), Bu + n, 0],
          }),
        ),
      ),
    ],
  };
}
function Ju() {
  let e = ["iron", "base"];
  return [
    ...[-0.28, 0.28].map((t) =>
      paint(new BoxGeometry(0.05, 0.16, 0.05), e, {
        at: [t, Hu + 0.12, 0],
      }),
    ),
    paint(roundedBox(Wu.w + 0.06, Wu.h + 0.06, 0.05, 0.015), e, {
      at: [0, Wu.y, 0],
    }),
    paint(new BoxGeometry(Wu.w - 0.04, Wu.h - 0.04, 0.01), ["sky-indigo", "base"], {
      at: [0, Wu.y, 0.028],
    }),
  ];
}
function Yu() {
  return toFaceted(new PlaneGeometry(Uu.w, Uu.h)).applyMatrix4(
    composeMatrix({
      at: Uu.at,
    }),
  );
}
function Xu() {
  let e = Ku();
  let t = qu();
  return {
    body: mergeParts([...e.body, ...t.body, ...Ju()]),
    window: mergeParts([...e.glass, ...t.glass]),
    ticker: Yu(),
    bar: paint(new BoxGeometry(1, 1, 1), ["snow", "light"]),
    lamp: {
      at: [0, 0.55, Vu[0].w / 2 + 0.5],
      radius: 1.3,
    },
  };
}
var Zu = [0, Wu.y + Wu.h / 2 + 0.07, 0];
function Qu(e, t) {
  let n = (n, r) => Math.sin(e * n + t * 1.9 + r);
  let r = n(0.7, 0.3) * 0.03 + (t - 2) * 0.018;
  let i = 0.045 + (0.5 + n(1.3, 1.1) * 0.5) * 0.04;
  let a = 0.03 + (0.5 + n(1.9, 2.4) * 0.5) * 0.025;
  return {
    bottom: r - i,
    top: r + i,
    low: r - i - a,
    high: r + i + a,
  };
}
var $u = [true, false, true, true, false];
var ed = {
  width: 1024,
  height: 64,
  slots: 8,
};
function td(e) {
  let { ctx } = e;
  let { width, height, slots } = ed;
  let a = W("meadow", "light");
  let o = W("roof", "light");
  ctx.fillStyle = W("iron", "dark");
  ctx.fillRect(0, 0, width, height);
  let s = mulberry32(7);
  let c = width / slots;
  let l = height / 2;
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  for (let e = 0; e < slots; e++) {
    let n = e * c;
    let r = s() > 0.42;
    ctx.fillStyle = r ? a : o;
    ctx.beginPath();
    if (r) {
      ctx.moveTo(n + 14, l + 9);
      ctx.lineTo(n + 34, l + 9);
      ctx.lineTo(n + 24, l - 10);
    } else {
      ctx.moveTo(n + 14, l - 9);
      ctx.lineTo(n + 34, l - 9);
      ctx.lineTo(n + 24, l + 10);
    }
    ctx.closePath();
    ctx.fill();
    ctx.font = `700 26px ${Pu.mono}`;
    ctx.fillText((0.05 + s() * 2.9).toFixed(2), n + 40, l + 2);
    let i = n + 112;
    let u = 10 + s() * 14;
    ctx.fillRect(i - 0.75, l - u / 2 - 7, 1.5, u + 14);
    zu(ctx, i - 4, l - u / 2, 8, u, 1.5);
    ctx.fill();
    ctx.fillStyle = W("iron", "light");
    ctx.beginPath();
    ctx.arc(n + c - 4, l, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
}
var nd = 0.05;
var rd = {
  body: 0.075,
  wick: 0.014,
  beacon: 0.05,
};
var id = Gu.length * 2 + 1;
export function OfficeTower({ look, rt }) {
  let nRef = useRef(null);
  let rRef = useRef(null);
  let i = useMemo(() => Xu(), []);
  let a = useMemo(() => {
    let e = Fu(ed.width, ed.height);
    e.texture.wrapS = RepeatWrapping;
    e.texture.repeat.set(Uu.w / Uu.h / (ed.width / ed.height), 1);
    return e;
  }, []);
  let o = useMemo(() => look.plain(a.texture, 0.9), [look, a]);
  jc([i.body, i.window, i.ticker, i.bar, a.texture, o]);
  Nc(rt, nRef, [i.lamp]);
  let s = useMemo(
    () => ({
      m: new Matrix4(),
      q: new Quaternion(),
      p: new Vector3(),
      s: new Vector3(),
    }),
    [],
  );
  let cRef = useRef(-1);
  useEffect(() => {
    let e = () => {
      td(a);
      Iu(a);
    };
    e();
    Lu(e, ["700 26px"]);
  }, [a]);
  let l = (e, t) => {
    let { m, q, p, s: a } = s;
    Gu.forEach((o, s) => {
      let c = Qu(t, s);
      let l = Wu.z + 0.02;
      e.setMatrixAt(
        s,
        m.compose(
          p.set(o, Wu.y + (c.bottom + c.top) / 2, l),
          q,
          a.set(rd.body, c.top - c.bottom, rd.body * 0.6),
        ),
      );
      e.setMatrixAt(
        Gu.length + s,
        m.compose(
          p.set(o, Wu.y + (c.low + c.high) / 2, l - 0.005),
          q,
          a.set(rd.wick, c.high - c.low, rd.wick),
        ),
      );
    });
    let o = +(t % 1.6 < 0.3);
    e.setMatrixAt(id - 1, m.compose(p.set(...Zu), q, a.setScalar(rd.beacon * o)));
    e.instanceMatrix.needsUpdate = true;
  };
  useLayoutEffect(() => {
    let e = rRef.current;
    if (!e) {
      return;
    }
    let t = new Color();
    Gu.forEach((n, r) => {
      swatchColour($u[r] ? "meadow" : "roof", "light", t);
      e.setColorAt(r, t);
      e.setColorAt(Gu.length + r, t);
    });
    e.setColorAt(id - 1, swatchColour("roof", "light", t));
    e.instanceColor.needsUpdate = true;
    l(e, 0);
  }, []);
  useFrame(() => {
    let e = rRef.current;
    if (e && rt.storyOn && rt.storyTime !== cRef.current) {
      cRef.current = rt.storyTime;
      a.texture.offset.setX((rt.storyTime * nd) % 1);
      l(e, rt.storyTime);
    }
  });
  return (
    <group ref={nRef}>
      <mesh geometry={i.body} material={look.body} castShadow={true} receiveShadow={true} />
      <mesh geometry={i.window} material={look.window} />
      <mesh geometry={i.ticker} material={o} />
      <instancedMesh ref={rRef} args={[i.bar, look.glow, id]} frustumCulled={false} />
    </group>
  );
}
