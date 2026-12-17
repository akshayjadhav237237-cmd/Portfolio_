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
import { useEffect } from "react";
import { Fragment } from "react/jsx-runtime";
import { Vector4 } from "three";
import { vc } from "../planet/sceneryCache.js";
import { oc } from "../planet/trackProps.js";
import { ChunkedMesh } from "./Chunked.jsx";
import { QS, addGlowPoint } from "../three/glowPoints.js";
import { RS, zS } from "../three/materials.js";
export function FloatingLanterns() {
  let { lanterns } = vc();
  useEffect(() => {
    let t = lanterns.spots.map((e) =>
      addGlowPoint(new Vector4(e.glass.x, e.glass.y, e.glass.z, oc.pool), {
        rank: QS,
      }),
    );
    return () => t.forEach((e) => e());
  }, [lanterns]);
  return (
    <Fragment>
      <ChunkedMesh chunked={lanterns.body} material={RS} />
      <ChunkedMesh chunked={lanterns.glass} material={zS} receiveShadow={false} />
    </Fragment>
  );
}
export function rg(e) {
  let t = document.createElement("div");
  t.setAttribute("aria-hidden", "true");
  Object.assign(t.style, {
    position: "absolute",
    top: "0",
    left: "0",
    pointerEvents: "none",
    visibility: "hidden",
    zIndex: "25",
  });
  let n = document.createElement("div");
  Object.assign(n.style, {
    position: "relative",
    padding: "5px 12px",
    borderRadius: "14px",
    background: "color-mix(in srgb, var(--snow-light) 92%, transparent)",
    color: "var(--sky-indigo)",
    font: "600 13px/1.2 var(--font-ui)",
    whiteSpace: "nowrap",
    userSelect: "none",
    boxShadow: "0 4px 12px rgb(var(--sky-indigo-dark-rgb) / 0.35)",
    transformOrigin: "50% 100%",
    transition: "transform 220ms cubic-bezier(.34,1.56,.64,1), opacity 160ms ease-out",
  });
  let r = document.createElement("div");
  Object.assign(r.style, {
    position: "absolute",
    left: "50%",
    bottom: "-6px",
    width: "12px",
    height: "12px",
    marginLeft: "-6px",
    background: "inherit",
    transform: "rotate(45deg)",
    borderRadius: "2px",
  });
  n.appendChild(r);
  let i = document.createElement("span");
  i.style.position = "relative";
  n.appendChild(i);
  t.appendChild(n);
  e.appendChild(t);
  return {
    show(e, r) {
      i.textContent = e;
      t.style.visibility = "visible";
      if (r) {
        n.style.transition = "none";
        n.style.transform = "scale(0.4)";
        n.style.opacity = "0";
        n.offsetWidth;
        n.style.transition = "transform 220ms cubic-bezier(.34,1.56,.64,1), opacity 160ms ease-out";
        n.style.transform = "scale(1)";
        n.style.opacity = "1";
      } else {
        n.style.transition = "none";
        n.style.transform = "scale(1)";
        n.style.opacity = "1";
      }
    },
    place(e, n) {
      t.style.transform = `translate3d(${e.toFixed(1)}px, ${n.toFixed(1)}px, 0) translate(-50%, calc(-100% - 8px))`;
    },
    hide() {
      t.style.visibility = "hidden";
    },
    dispose() {
      t.remove();
    },
  };
}
