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
import { useRef, useState } from "react";
import { content } from "../content/content.js";
import { classifySwipe } from "../content/galleryNav.js";
import { Ga, Ka, Z } from "./layout.js";
import cardStyles from "./Card.module.css";
var Vg = content.ui.card;
var Hg = 6;
var Ug = () => ({
  id: -1,
  x0: 0,
  y0: 0,
  t0: 0,
  share0: 0,
  lastY: 0,
  lastT: 0,
  v: 0,
  axis: null,
  peek: 0,
});
function Wg(e, t) {
  let n = classifySwipe({
    dx: e,
    dy: 0,
    ms: t,
    width: window.innerWidth || 1,
    height: window.innerHeight || 1,
  });
  if (n === "next" || n === "previous") {
    return n;
  } else {
    return null;
  }
}
function Gg(e) {
  let t = e.closest('[role="dialog"]');
  let n = t?.querySelector("[data-sheet-handle]");
  let r = t?.querySelector("header");
  let i = (t && parseFloat(getComputedStyle(t).paddingBottom)) || 0;
  let a = (n?.offsetHeight ?? 24) + (r?.offsetHeight ?? 56) + i + 2;
  return Math.min(Z.snaps[0] - 0.1, a / (window.innerHeight || 1));
}
export function useSheet(e, t) {
  let [stateN, setStateN] = useState(Z.snaps[0]);
  let [stateI, setStateI] = useState(0);
  let [stateO, setStateO] = useState(null);
  let [stateC, setStateC] = useState(0);
  let uRef = useRef(Ug());
  let dRef = useRef(false);
  let f = stateI > 0 && stateN === stateI;
  let p = () =>
    setStateN((e) => (e === Z.snaps[1] ? Z.snaps[0] : e === Z.snaps[0] ? Z.snaps[1] : Z.snaps[0]));
  return {
    share: stateO ?? stateN,
    dragging: stateO !== null || stateC !== 0,
    peeked: f && stateO === null,
    swipe: stateC,
    dragProps: {
      onPointerDown: (e) => {
        if (e.pointerType !== "mouse" || e.button === 0) {
          e.currentTarget.setPointerCapture(e.pointerId);
          dRef.current = false;
          uRef.current = {
            ...Ug(),
            id: e.pointerId,
            x0: e.clientX,
            y0: e.clientY,
            t0: e.timeStamp,
            share0: stateN,
            lastY: e.clientY,
            lastT: e.timeStamp,
            peek: Gg(e.currentTarget),
          };
        }
      },
      onPointerMove: (e) => {
        let t = uRef.current;
        if (
          t.id !== e.pointerId ||
          ((t.axis ??= Ga(e.clientX - t.x0, e.clientY - t.y0, Hg)),
          t.axis === "x" && setStateC(e.clientX - t.x0),
          t.axis !== "y")
        ) {
          return;
        }
        let n = window.innerHeight || 1;
        let r = Math.max((e.timeStamp - t.lastT) / 1000, 0.001);
        t.v += ((t.lastY - e.clientY) / n / r - t.v) * 0.5;
        t.lastY = e.clientY;
        t.lastT = e.timeStamp;
        setStateO(Math.min(0.96, Math.max(0.03, t.share0 + (t.y0 - e.clientY) / n)));
      },
      onPointerUp: (i) => {
        let c = uRef.current;
        if (c.id !== i.pointerId || ((c.id = -1), !c.axis)) {
          return;
        }
        dRef.current = true;
        if (c.axis === "x") {
          setStateC(0);
          let e = Wg(i.clientX - c.x0, i.timeStamp - c.t0);
          if (e) {
            t(e);
          }
          return;
        }
        let f = Ka(stateO ?? stateN, c.v, c.peek);
        setStateO(null);
        if (f === 0) {
          e();
        } else {
          if (f === c.peek) {
            setStateI(c.peek);
          }
          setStateN(f);
        }
      },
      onPointerCancel: () => {
        uRef.current.id = -1;
        setStateO(null);
        setStateC(0);
      },
    },
    toggle: p,
    click: () => {
      if (dRef.current) {
        dRef.current = false;
      } else {
        p();
      }
    },
    headClick: () => {
      if (dRef.current) {
        dRef.current = false;
      } else if (f) {
        setStateN(Z.snaps[0]);
      }
    },
    reveal: () => {
      if (f) {
        setStateN(Z.snaps[0]);
      }
    },
  };
}
export function useSwipe(e) {
  let [stateT, setStateT] = useState(0);
  let rRef = useRef(Ug());
  return {
    swipe: stateT,
    dragProps: {
      onPointerDown: (e) => {
        if (e.pointerType === "touch") {
          rRef.current = {
            ...Ug(),
            id: e.pointerId,
            x0: e.clientX,
            y0: e.clientY,
            t0: e.timeStamp,
          };
        }
      },
      onPointerMove: (e) => {
        let t = rRef.current;
        if (t.id === e.pointerId) {
          t.axis ??= Ga(e.clientX - t.x0, e.clientY - t.y0, Hg);
          if (t.axis === "x") {
            if (!e.currentTarget.hasPointerCapture(e.pointerId)) {
              e.currentTarget.setPointerCapture(e.pointerId);
            }
            setStateT(e.clientX - t.x0);
          } else if (t.axis === "y") {
            t.id = -1;
          }
        }
      },
      onPointerUp: (t) => {
        let i = rRef.current;
        if (i.id !== t.pointerId || ((i.id = -1), i.axis !== "x")) {
          return;
        }
        setStateT(0);
        let a = Wg(t.clientX - i.x0, t.timeStamp - i.t0);
        if (a) {
          e(a);
        }
      },
      onPointerCancel: () => {
        rRef.current.id = -1;
        setStateT(0);
      },
    },
  };
}
export function SheetHandle({ sheet }) {
  let t = sheet.share > (Z.snaps[0] + Z.snaps[1]) / 2;
  return (
    <button
      type="button"
      className={cardStyles.handle}
      data-sheet-handle={true}
      aria-expanded={t}
      aria-label={t ? Vg.shrink : Vg.expand}
      onClick={sheet.click}
      {...sheet.dragProps}
    >
      <span aria-hidden="true" />
    </button>
  );
}
