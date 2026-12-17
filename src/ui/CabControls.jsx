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
import { useState } from "react";
import { useShallow } from "zustand/react/shallow";
import { content } from "../content/content.js";
import { useReducedMotion } from "../hooks/useReducedMotion.js";
import { useJourney } from "../state/journey.js";
import cabStyles from "./CabControls.module.css";
var kg = content.ui.cab;
function Glyph({ children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}
var jg = (
  <Glyph>
    <path d="M3 7.5h9.5" />
    <path d="M4.5 7.5V17h7V7.5" />
    <rect x="6.3" y="9.5" width="3.4" height="3" rx="0.6" />
    <path d="M11.5 11h7.5a1.5 1.5 0 0 1 1.5 1.5V17h-9" />
    <path d="M16.5 11V8h2v3" />
    <circle cx="8" cy="19" r="1.4" />
    <circle cx="16" cy="19" r="1.4" />
  </Glyph>
);
var Mg = (
  <Glyph>
    <path d="M10 4.5H6a1.5 1.5 0 0 0-1.5 1.5v12A1.5 1.5 0 0 0 6 19.5h4" />
    <path d="M10.5 12h9M16 8.5l3.5 3.5-3.5 3.5" />
  </Glyph>
);
var Ng = (
  <Glyph>
    <path d="M17.5 7.5H8a4.5 4.5 0 0 0 0 9h8a4.5 4.5 0 0 0 3.6-7.2" />
    <path d="M15 5l2.5 2.5L15 10" />
  </Glyph>
);
var Pg = (
  <Glyph>
    <rect x="7" y="7" width="10" height="10" rx="2.2" />
  </Glyph>
);
export function CabControls() {
  let e = useReducedMotion();
  let { cab, loop, destination, enterCab, leaveCab, rideLoop, stopLoop } = useJourney(
    useShallow((e) => ({
      cab: e.cab,
      loop: e.loop,
      destination: e.destination,
      enterCab: e.enterCab,
      leaveCab: e.leaveCab,
      rideLoop: e.rideLoop,
      stopLoop: e.stopLoop,
    })),
  );
  let c = loop !== null;
  let [stateL, setStateL] = useState({
    cab: cab,
    text: "",
  });
  if (stateL.cab !== cab) {
    setStateL({
      cab: cab,
      text: cab ? kg.entered : kg.left,
    });
  }
  return (
    <div className={cabStyles.group} role="group" aria-label={kg.label}>
      <button
        type="button"
        className={cabStyles.button}
        data-on={cab || undefined}
        aria-label={cab ? kg.leave : kg.seat}
        title={cab ? kg.leaveHint : kg.seatHint}
        onClick={cab ? leaveCab : enterCab}
      >
        {cab ? Mg : jg}
      </button>
      {cab && !e && (
        <button
          type="button"
          className={cabStyles.button}
          data-on={c || undefined}
          aria-label={c ? kg.stop : kg.ride}
          title={c ? kg.stopHint : kg.rideHint}
          disabled={!c && destination !== null}
          onClick={c ? stopLoop : rideLoop}
        >
          {c ? Pg : Ng}
        </button>
      )}
      <p className="sr-only" aria-live="polite">
        {stateL.text}
      </p>
    </div>
  );
}
