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
import { lazy, Suspense, useEffect, useId, useMemo, useRef, useState } from "react";
import { content } from "../content/content.js";
import { fill } from "../content/helpers.js";
import { useReducedMotion } from "../hooks/useReducedMotion.js";
import { lanternSignature, mergeLanterns, useLanterns } from "../lanterns/lanterns.js";
import { scrollIntoParent } from "./scrollIntoView.js";
import lanternStyles from "./Lanterns.module.css";
var LanternForm = lazy(() => import("./LanternForm.jsx"));
var Bt = content.ui.lanterns;
export function Lanterns() {
  let e = useId();
  let t = useLanterns((e) => e.lit);
  let n = useLanterns((e) => e.mine);
  let r = useMemo(() => mergeLanterns(t, n), [t, n]);
  let [stateI, setStateI] = useState(false);
  let [stateO, setStateO] = useState(false);
  let [stateC, setStateC] = useState(false);
  let uRef = useRef(null);
  let dRef = useRef(null);
  let fRef = useRef(false);
  let p = useLanterns((e) => e.composing);
  let m = useReducedMotion();
  useEffect(() => void useLanterns.getState().load(), []);
  useEffect(() => {
    if (!p) {
      return;
    }
    useLanterns.getState().stopAsking();
    let e = dRef.current?.querySelector("form");
    if (e) {
      e.querySelector("textarea")?.focus({
        preventScroll: true,
      });
      scrollIntoParent(e, !m);
    } else {
      setStateO(true);
      setStateI(true);
    }
  }, [p, m]);
  useEffect(() => {
    if (!stateI && fRef.current) {
      uRef.current?.focus();
    }
    fRef.current = false;
  }, [stateI]);
  return (
    <section ref={dRef} className={lanternStyles.section} aria-labelledby={`${e}-heading`}>
      <h4 id={`${e}-heading`}>{Bt.heading}</h4>
      <p className={lanternStyles.intro}>{Bt.intro}</p>
      {stateI ? (
        <Suspense fallback={null}>
          <LanternForm
            onClose={() => {
              fRef.current = true;
              setStateI(false);
              setStateO(false);
            }}
            reveal={stateO}
          />
        </Suspense>
      ) : (
        <p>
          <button
            ref={uRef}
            type="button"
            className="btn btn-primary"
            onClick={() => setStateI(true)}
          >
            {Bt.open}
          </button>
        </p>
      )}
      <p>
        <button
          type="button"
          className={lanternStyles.toggle}
          aria-expanded={stateC}
          aria-controls={`${e}-list`}
          onClick={() => setStateC(!stateC)}
        >
          {stateC
            ? Bt.hide
            : fill(Bt.read, {
                count: r.length,
              })}
        </button>
      </p>
      <div id={`${e}-list`} hidden={!stateC}>
        {r.length > 0 ? (
          <ul className={lanternStyles.list} aria-label={Bt.listLabel}>
            {r.map((e) => (
              <li data-waiting={e.waiting || undefined} key={e.id}>
                <span className={lanternStyles.message}>{e.message}</span>
                <span className={lanternStyles.detail}>{lanternSignature(e)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className={lanternStyles.intro}>{Bt.none}</p>
        )}
      </div>
    </section>
  );
}
