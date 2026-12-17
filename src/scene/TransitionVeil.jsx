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
import { addAfterEffect, useThree } from "@react-three/fiber";
import gsap from "gsap";
import { useEffect } from "react";
import { Fragment } from "react/jsx-runtime";
import { motion } from "../content/motion.js";
import { swatchColour } from "../three/geometry.js";
var Nr = `#${swatchColour("sky-plum", "dark").getHexString()}`;
var Pr = {
  dark: null,
  snap: null,
};
var Fr = [];
var Ir = null;
var Lr = 0;
export function Rr(e) {
  let t = Pr.dark;
  if (t && e !== Lr) {
    Lr = e;
    t.style.opacity = String(e);
    t.style.visibility = e > 0.001 ? "visible" : "hidden";
  }
}
export function zr(e) {
  if (Ir) {
    Fr.push(e);
    Ir();
  } else {
    e();
  }
}
export function VeilController() {
  let e = useThree((e) => e.gl);
  let t = useThree((e) => e.invalidate);
  useEffect(() => {
    Ir = () => t();
    let n = addAfterEffect(() => {
      if (Fr.length === 0) {
        return;
      }
      let n = Fr;
      Fr = [];
      let r = Pr.snap;
      if (r) {
        let t = e.domElement;
        r.width = t.width;
        r.height = t.height;
        r.getContext("2d")?.drawImage(t, 0, 0);
        gsap.killTweensOf(r);
        let { duration, ease } = motion.crossfade;
        gsap.fromTo(
          r,
          {
            autoAlpha: 1,
          },
          {
            autoAlpha: 0,
            duration: duration,
            ease: ease,
          },
        );
      }
      for (let e of n) {
        e();
      }
      queueMicrotask(() => t());
    });
    return () => {
      n();
      Ir = null;
      for (let e of Fr.splice(0)) {
        e();
      }
    };
  }, [e, t]);
  return null;
}
var Vr = {
  position: "fixed",
  inset: 0,
  width: "100%",
  height: "100%",
  opacity: 0,
  visibility: "hidden",
  pointerEvents: "none",
  zIndex: 30,
};
export function TransitionVeil() {
  return (
    <Fragment>
      <div
        aria-hidden="true"
        ref={(e) => {
          Pr.dark = e;
          Lr = 0;
        }}
        style={{
          ...Vr,
          background: Nr,
        }}
      />
      <canvas
        aria-hidden="true"
        ref={(e) => {
          Pr.snap = e;
        }}
        style={Vr}
      />
    </Fragment>
  );
}
