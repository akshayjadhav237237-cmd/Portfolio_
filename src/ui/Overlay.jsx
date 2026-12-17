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
import { Suspense, useEffect } from "react";
import { useShallow } from "zustand/react/shallow";
import { isGalleryStop } from "../content/galleryNav.js";
import { useViewportHeight, useViewportWidth } from "../hooks/useViewport.js";
import { TransitionVeil } from "../scene/TransitionVeil.jsx";
import { useJourney } from "../state/journey.js";
import { useLoading } from "../state/loading.js";
import { CardHost, GalleryOverlay, c_, l_ } from "./Card.jsx";
import { CornerButtons } from "./CornerButtons.jsx";
import { DepartureBoard } from "./DepartureBoard.jsx";
import { Landing } from "./Landing.jsx";
import { Wa } from "./layout.js";
import { RouteBar } from "./RouteBar.jsx";
export function Overlay() {
  let { screen, card, travelTo, galleryOpen } = useJourney(
    useShallow((e) => ({
      screen: e.screen,
      card: e.card,
      travelTo: e.travelTo,
      galleryOpen: e.galleryOpen,
    })),
  );
  let i = useLoading((e) => e.ready);
  let a = useViewportWidth();
  let o = Wa(a, useViewportHeight());
  let s = screen === "journey" && card !== null;
  let c = s && o.kind === "side" ? o.footprint : 0;
  let l = s && isGalleryStop(card.stop);
  useEffect(() => {
    if (l) {
      l_().catch(() => undefined);
    }
  }, [l]);
  let u = {
    "--dock-w": `${c}px`,
    "--board-top": a - c >= c_ ? "12px" : "66px",
  };
  return (
    <div style={u}>
      <TransitionVeil />
      {i && screen === "landing" && <Landing />}
      {i && screen === "journey" && <DepartureBoard />}
      {i && screen === "journey" && (!s || o.kind !== "sheet") && <RouteBar />}
      {i && <CardHost />}
      {i && l && galleryOpen && (
        <Suspense fallback={null}>
          <GalleryOverlay />
        </Suspense>
      )}
      <CornerButtons onContact={() => travelTo("contact")} />
    </div>
  );
}
function f_(e) {
  if (!e || typeof e != "object") {
    return false;
  }
  let t = e;
  let n = t.tagName?.toUpperCase();
  if (n === "INPUT" || n === "TEXTAREA" || n === "SELECT" || t.isContentEditable) {
    return true;
  }
  let r = t.getAttribute?.("role");
  return r === "slider" || r === "textbox" || r === "listbox" || r === "tablist";
}
function p_(e) {
  if (e.repeat || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || f_(e.target)) {
    return null;
  } else if (e.key === "ArrowRight") {
    return "next";
  } else if (e.key === "ArrowLeft") {
    return "previous";
  } else {
    return null;
  }
}
export function m_() {
  useEffect(() => {
    let e = (e) => {
      if (useJourney.getState().galleryOpen) {
        return;
      }
      let t = p_(e);
      if (t) {
        e.preventDefault();
        useJourney.getState()[t]();
      }
    };
    window.addEventListener("keydown", e);
    return () => window.removeEventListener("keydown", e);
  }, []);
}
function h_(e, t) {
  return t && e.key === "Escape" && !e.repeat && !e.defaultPrevented;
}
export function g_() {
  useEffect(() => {
    let e = (e) => {
      let t = useJourney.getState();
      if (h_(e, t.cab)) {
        e.preventDefault();
        t.leaveCab();
      }
    };
    window.addEventListener("keydown", e);
    return () => window.removeEventListener("keydown", e);
  }, []);
}
