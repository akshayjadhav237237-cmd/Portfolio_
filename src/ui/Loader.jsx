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
import { useEffect, useState } from "react";
import { content } from "../content/content.js";
import { fill, isTodo } from "../content/helpers.js";
import { useLoading } from "../state/loading.js";
import { TrainGlyph } from "./TrainGlyph.jsx";
import loaderStyles from "./Loader.module.css";
export var hasText = (e) => e !== undefined && e !== "" && !isTodo(e);
var ge = content.ui.loader;
var _e = 70;
var ve = Math.PI * 2 * _e;
var ye = 600;
export function Loader() {
  let e = useLoading((e) => e.progress);
  let t = useLoading((e) => e.ready);
  let [stateN, setStateN] = useState(false);
  let [stateI, setStateI] = useState(t);
  if (t !== stateI) {
    setStateI(t);
    if (!t) {
      setStateN(false);
    }
  }
  useEffect(() => {
    if (!t) {
      return;
    }
    let e = setTimeout(() => setStateN(true), ye);
    return () => clearTimeout(e);
  }, [t]);
  if (stateN) {
    return null;
  }
  let o = Math.round(e * 100);
  return (
    <div className={loaderStyles.screen} data-done={t || undefined}>
      <div
        className={loaderStyles.ring}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={o}
        aria-valuetext={fill(ge.progress, {
          percent: o,
        })}
        aria-label={ge.label}
      >
        <svg viewBox="0 0 180 180" aria-hidden="true">
          <circle className={loaderStyles.ballast} cx="90" cy="90" r={_e} />
          <circle className={loaderStyles.sleepers} cx="90" cy="90" r={_e} />
          <circle
            className={loaderStyles.done}
            cx="90"
            cy="90"
            r={_e}
            strokeDasharray={ve}
            strokeDashoffset={ve * (1 - e)}
          />
        </svg>
        <div
          className={loaderStyles.arm}
          style={{
            transform: `rotate(${e * 360}deg)`,
          }}
        >
          <div className={loaderStyles.engine}>
            <TrainGlyph size={34} />
          </div>
        </div>
        <span className={loaderStyles.percent} aria-hidden="true">
          {o}%
        </span>
      </div>
      <p className={loaderStyles.label}>{ge.label}</p>
    </div>
  );
}
