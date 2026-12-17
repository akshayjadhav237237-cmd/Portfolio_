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
import { useEffect, useRef } from "react";
import { useShallow } from "zustand/react/shallow";
import { content } from "../content/content.js";
import { useJourney } from "../state/journey.js";
import { hasLeftHome } from "../state/visited.js";
import { CabControls } from "./CabControls.jsx";
import { Icon } from "./Icon.jsx";
import routeStyles from "./RouteBar.module.css";
var Lg = content.ui.hotbar;
function ResetIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3" />
      <path d="M4.5 4v4h4" />
    </svg>
  );
}
export function RouteBar() {
  let { currentStop, destination, visited, travelTo, resetJourney } = useJourney(
    useShallow((e) => ({
      currentStop: e.currentStop,
      destination: e.destination,
      visited: e.visited,
      travelTo: e.travelTo,
      resetJourney: e.resetJourney,
    })),
  );
  let a = hasLeftHome(visited);
  let o = destination ?? currentStop;
  let sRef = useRef(null);
  useEffect(() => {
    sRef.current?.querySelector("[aria-current]")?.scrollIntoView({
      block: "nearest",
      inline: "nearest",
    });
  }, [o]);
  return (
    <nav className={`glass ${routeStyles.bar}`} aria-label={Lg.label} data-hud-panel={true}>
      <CabControls />
      <ol ref={sRef} className={routeStyles.list}>
        {content.stops.map((e) => {
          let t = e.id === o;
          let i = visited.includes(e.id);
          let a = [e.title, t ? Lg.current : "", i && !t ? Lg.visited : ""]
            .filter(Boolean)
            .join(", ");
          return (
            <li key={e.id}>
              <button
                type="button"
                className={routeStyles.stop}
                aria-current={t ? "location" : undefined}
                aria-label={a}
                title={e.title}
                onClick={() => travelTo(e.id)}
              >
                <Icon icon={e.icon} />
                <span className={routeStyles.dot} data-lit={i || undefined} aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ol>
      {a && (
        <button
          type="button"
          className={routeStyles.reset}
          aria-label={Lg.reset}
          title={Lg.resetHint}
          onClick={() => {
            resetJourney();
            sRef.current?.querySelector("[aria-current]")?.focus();
          }}
        >
          <ResetIcon />
        </button>
      )}
    </nav>
  );
}
