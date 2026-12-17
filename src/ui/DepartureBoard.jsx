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
import { fill, stopById } from "../content/helpers.js";
import { useReducedMotion } from "../hooks/useReducedMotion.js";
import { Md, Nd } from "../scene/buildings/HomeStation.jsx";
import { an, useJourney } from "../state/journey.js";
import boardStyles from "./DepartureBoard.module.css";
var wg = content.ui.board;
function FlapCell({ char, index, reduced }) {
  let [stateR, setStateR] = useState({
    from: char,
    to: char,
    n: 0,
  });
  if (stateR.to !== char) {
    setStateR({
      from: stateR.to,
      to: char,
      n: stateR.n + 1,
    });
  }
  let { from, to, n } = stateR;
  let c = {
    "--d": `${Nd(index)}s`,
  };
  if (reduced || n === 0) {
    return (
      <span className={boardStyles.cell}>
        <span className={`${boardStyles.whole} ${n > 0 ? boardStyles.fadeIn : ""}`} key={n}>
          {to}
        </span>
      </span>
    );
  } else {
    return (
      <span className={boardStyles.cell}>
        <span className={`${boardStyles.half} ${boardStyles.top}`}>
          <span>{to}</span>
        </span>
        <span className={`${boardStyles.half} ${boardStyles.bottom}`}>
          <span>{from}</span>
        </span>
        <span
          className={`${boardStyles.half} ${boardStyles.top} ${boardStyles.foldDown}`}
          style={c}
          key={`a${n}`}
        >
          <span>{from}</span>
        </span>
        <span
          className={`${boardStyles.half} ${boardStyles.bottom} ${boardStyles.land}`}
          style={c}
          key={`b${n}`}
        >
          <span>{to}</span>
        </span>
      </span>
    );
  }
}
function FlapText({ text, reduced: t }) {
  return (
    <span className={boardStyles.cells} aria-hidden="true">
      {[...text].map((e, n) => (
        <FlapCell char={e} index={n} reduced={t} key={n} />
      ))}
    </span>
  );
}
export function DepartureBoard() {
  let e = useReducedMotion();
  let t = useJourney(
    useShallow((e) => ({
      currentStop: e.currentStop,
      destination: e.destination,
      card: e.card,
      previous: e.previous,
      next: e.next,
      openCard: e.openCard,
    })),
  );
  let n = Md(t);
  let r = stopById(t.currentStop);
  let i = stopById(an(t, -1));
  let a = stopById(an(t, 1));
  let o = t.destination !== null;
  let s = t.destination
    ? fill(wg.departingTo, {
        stop: stopById(t.destination).title,
      })
    : fill(wg.arrived, {
        stop: r.title,
        platform: r.platform,
      });
  let c = `${wg.now}: ${o ? wg.departing : r.title}. ${wg.next}: ${o ? stopById(t.destination).title : a.title}.`;
  return (
    <section className={`glass ${boardStyles.board}`} aria-label={wg.label} data-hud-panel={true}>
      <button
        type="button"
        className={boardStyles.arrowButton}
        onClick={t.previous}
        aria-label={fill(wg.previous, {
          stop: i.title,
        })}
      >
        <span aria-hidden="true" className={`${boardStyles.chevron} ${boardStyles.left}`} />
      </button>
      <div className={boardStyles.rows}>
        <p className="sr-only">{c}</p>
        <button
          type="button"
          className={boardStyles.row}
          onClick={() => t.openCard()}
          disabled={o || t.card !== null}
          aria-label={fill(wg.openCard, {
            stop: r.title,
          })}
        >
          <span className={boardStyles.caption} aria-hidden="true">
            {wg.now}
          </span>
          <FlapText text={n.now} reduced={e} />
        </button>
        <div className={boardStyles.row} aria-hidden="true">
          <span className={boardStyles.caption}>{wg.next}</span>
          <FlapText text={n.next} reduced={e} />
        </div>
      </div>
      <button
        type="button"
        className={boardStyles.arrowButton}
        onClick={t.next}
        aria-label={fill(wg.nextButton, {
          stop: a.title,
        })}
      >
        <span aria-hidden="true" className={boardStyles.chevron} />
      </button>
      <p className="sr-only" aria-live="polite">
        {s}
      </p>
    </section>
  );
}
