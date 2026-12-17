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
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { Vector3 } from "three";
import { ia } from "../math/sphere.js";
import { Oo } from "../planet/config.js";
import { Js } from "../planet/world.js";
import { useJourney } from "../state/journey.js";
import { BASE_COLOURS } from "../theme/palette.js";
import { Fa } from "../track/footprints.js";
function pl(e, t, n, r, i) {
  for (let a = 0; a < i.length; a++) {
    let a = i.find(
      (i) => Math.abs(e - i.x) < (n + i.w) / 2 + 3 && Math.abs(t - i.y) < (r + i.h) / 2 + 3,
    );
    if (!a) {
      break;
    }
    t = a.y - (r + a.h) / 2 - 3;
  }
  return t;
}
function ml(e) {
  if (e.length === 0) {
    return null;
  }
  let t = {
    x0: Infinity,
    y0: Infinity,
    x1: -Infinity,
    y1: -Infinity,
  };
  for (let n of e) {
    t.x0 = Math.min(t.x0, n.x);
    t.y0 = Math.min(t.y0, n.y);
    t.x1 = Math.max(t.x1, n.x);
    t.y1 = Math.max(t.y1, n.y);
  }
  return t;
}
function hl(e, t, n, r, i) {
  if (i) {
    return e + n / 2 > i.x0 && e - n / 2 < i.x1 && t + r / 2 > i.y0 && t - r / 2 < i.y1;
  } else {
    return false;
  }
}
var gl = Oo.radius + 0.3;
var _l = 6;
var vl = (e, t, n) => (t > n ? (t + n) / 2 : Math.min(n, Math.max(t, e)));
var yl = [];
var bl = {
  stop: null,
  box: null,
};
var xl = new Map(
  Js.map((e) => [
    e.stop.id,
    e.buildings.flatMap((e) => {
      let [t, n, r] = Fa[e.kind];
      return [-1, 1].flatMap((i) =>
        [0, 1].flatMap((a) =>
          [-1, 1].map((o) =>
            new Vector3((i * t) / 2, a * n, (o * r) / 2)
              .applyQuaternion(e.quaternion)
              .add(e.position),
          ),
        ),
      );
    }),
  ]),
);
export function LabelLayout() {
  let e = useMemo(() => new Vector3(), []);
  useFrame(({ camera, size }) => {
    yl.length = 0;
    let r = useJourney.getState();
    bl.stop = r.screen === "journey" && r.destination === null ? r.currentStop : null;
    let i = [];
    for (let r of bl.stop ? (xl.get(bl.stop) ?? []) : []) {
      e.copy(r).project(camera);
      if (e.z < 1) {
        i.push({
          x: ((e.x + 1) / 2) * size.width,
          y: ((1 - e.y) / 2) * size.height,
        });
      }
    }
    bl.box = ml(i);
  }, -0.5);
  return null;
}
var Cl = {
  padding: "4px 11px",
  borderRadius: "999px",
  background: "color-mix(in srgb, var(--sky-indigo) 70%, transparent)",
  color: "var(--cream-light)",
  border: "1.5px solid transparent",
  boxShadow:
    "inset 0 0 0 1px color-mix(in srgb, var(--snow-light) 18%, transparent), 0 4px 12px rgb(var(--sky-indigo-dark-rgb) / 0.35)",
  font: "500 12px/1.2 var(--font-ui)",
  whiteSpace: "nowrap",
  userSelect: "none",
  transition: "transform 160ms cubic-bezier(.34,1.56,.64,1)",
};
export function StationLabel({ text, stop, base, up, height, hovered }) {
  let o = useThree((e) => e.gl);
  let cRef = useRef(null);
  let lRef = useRef(null);
  let uRef = useRef("");
  let dRef = useRef({
    w: 0,
    h: 0,
  });
  let f = useMemo(() => base.clone().addScaledVector(up, height), [base, up, height]);
  let p = useMemo(() => new Vector3(), []);
  useLayoutEffect(() => {
    let t = o.domElement.parentElement;
    if (!t) {
      return;
    }
    let n = document.createElement("div");
    Object.assign(n.style, {
      position: "absolute",
      top: "0",
      left: "0",
      pointerEvents: "none",
      visibility: "hidden",
    });
    let r = document.createElement("div");
    Object.assign(r.style, Cl);
    r.textContent = text;
    n.appendChild(r);
    t.appendChild(n);
    cRef.current = n;
    lRef.current = r;
    uRef.current = "";
    let i = () => {
      dRef.current = {
        w: n.offsetWidth,
        h: n.offsetHeight,
      };
      uRef.current = "";
    };
    i();
    document.fonts?.ready.then(() => {
      if (cRef.current === n) {
        i();
      }
    });
    return () => {
      n.remove();
      cRef.current = null;
      lRef.current = null;
    };
  }, [o, text]);
  useEffect(() => {
    let e = lRef.current;
    if (e) {
      e.style.borderColor = hovered ? BASE_COLOURS.brass : "transparent";
      e.style.transform = `scale(${hovered ? 1.12 : 1})`;
    }
  }, [hovered, text]);
  useFrame(({ camera, size }) => {
    let r = cRef.current;
    if (!r) {
      return;
    }
    p.copy(f).project(camera);
    let i = p.z < 1 && Math.abs(p.x) <= 1 && Math.abs(p.y) <= 1 && ia(camera.position, f, gl);
    let a = dRef.current.w / 2 + _l;
    let o = dRef.current.h / 2 + _l;
    let s = vl(((p.x + 1) / 2) * size.width, a, size.width - a);
    let l = vl(((1 - p.y) / 2) * size.height, o, size.height - o);
    if (i && bl.stop !== null && stop !== bl.stop) {
      i = !hl(s, l, dRef.current.w, dRef.current.h, bl.box);
    }
    if (i) {
      let { w, h: t } = dRef.current;
      l = pl(s, l, w, t, yl);
      yl.push({
        x: s,
        y: l,
        w: w,
        h: t,
      });
    }
    let m = Math.max(0, 20 - Math.round(camera.position.distanceTo(f) / 4));
    let h = i ? `${s.toFixed(1)}|${l.toFixed(1)}|${m}` : "hidden";
    if (h !== uRef.current) {
      uRef.current = h;
      r.style.visibility = i ? "visible" : "hidden";
      if (i) {
        r.style.transform = `translate3d(${s.toFixed(1)}px, ${l.toFixed(1)}px, 0) translate(-50%, -50%)`;
        r.style.zIndex = String(m);
      }
    }
  });
  return null;
}
