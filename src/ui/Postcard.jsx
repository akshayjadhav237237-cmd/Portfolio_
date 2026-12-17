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
import { useEffect, useId, useRef, useState } from "react";
import {
  contactEndpoint,
  dn,
  gn,
  sendPostcard,
  un,
  validatePostcard,
} from "../contact/postcard.js";
import { content } from "../content/content.js";
import { useReducedMotion } from "../hooks/useReducedMotion.js";
import { useJourney } from "../state/journey.js";
import { Icon } from "./Icon.jsx";
import postcardStyles from "./Postcard.module.css";
var { contact, ui } = content;
var N = ui.postcard;
var bn = 1100;
var xn = un;
var Sn = (e) => {
  xn = e;
};
export function Postcard() {
  let e = useReducedMotion();
  let t = contactEndpoint();
  let n = useId();
  let [stateR, setStateR] = useState(() => xn);
  let [stateA, setStateA] = useState({});
  let [stateS, setStateS] = useState("idle");
  let lRef = useRef(null);
  let uRef = useRef(null);
  let dRef = useRef(undefined);
  let f = stateS === "sent";
  useEffect(() => () => window.clearTimeout(dRef.current), []);
  useEffect(() => {
    if (f) {
      lRef.current?.focus();
    }
  }, [f]);
  let p = (e, t) => {
    let n = {
      ...stateR,
      [e]: t,
    };
    Sn(n);
    setStateR(n);
    if (e !== "honeypot" && stateA[e]) {
      setStateA({
        ...stateA,
        [e]: undefined,
      });
    }
  };
  let m = async (i) => {
    i.preventDefault();
    if (!t || stateS === "sending") {
      return;
    }
    let a = validatePostcard(stateR, N);
    setStateA(a);
    let l = ["name", "email", "message"].find((e) => a[e]);
    if (l) {
      document.getElementById(`${n}-${l}`)?.focus();
    } else {
      setStateS("sending");
      try {
        await sendPostcard(stateR, t, N.subject);
        Sn(un);
        setStateS("sent");
        dRef.current = window.setTimeout(() => useJourney.getState().sendMailPlane(), e ? 0 : bn);
      } catch {
        setStateS("error");
      }
    }
  };
  let g = () => {
    setStateR(un);
    setStateA({});
    setStateS("idle");
    requestAnimationFrame(() => uRef.current?.focus());
  };
  let _ = (e, t, i, o = "text", c) => {
    let l = `${n}-${e}`;
    let d = `${l}-error`;
    let f = {
      id: l,
      name: e,
      value: stateR[e],
      maxLength: dn[e],
      required: true,
      "aria-invalid": stateA[e] ? true : undefined,
      "aria-describedby": stateA[e] ? d : undefined,
      className: postcardStyles.input,
      disabled: stateS === "sending",
    };
    return (
      <div className={postcardStyles.field}>
        <label htmlFor={l}>{t}</label>
        {i === "textarea" ? (
          <textarea {...f} rows={4} onChange={(t) => p(e, t.target.value)} />
        ) : (
          <input
            {...f}
            ref={e === "name" ? uRef : undefined}
            type={o}
            autoComplete={c}
            onChange={(t) => p(e, t.target.value)}
          />
        )}
        {stateA[e] && (
          <p id={d} className={postcardStyles.error}>
            {stateA[e]}
          </p>
        )}
      </div>
    );
  };
  let v = gn(stateR, contact.email, N.subject);
  return (
    <section
      className={postcardStyles.wrap}
      aria-labelledby={`${n}-heading`}
      data-reduced={e || undefined}
    >
      <h4 id={`${n}-heading`}>{N.heading}</h4>
      <div className={postcardStyles.postcard}>
        <div className={postcardStyles.flipper} data-flipped={f || undefined}>
          <form
            className={postcardStyles.front}
            onSubmit={m}
            noValidate={true}
            inert={f}
            aria-busy={stateS === "sending" || undefined}
          >
            <p className={postcardStyles.intro}>{N.intro}</p>
            {_("name", N.name, "input", "text", "name")}
            {_("email", N.email, "input", "email", "email")}
            {_("message", N.message, "textarea")}
            <div className={postcardStyles.honeypot} aria-hidden="true">
              <label htmlFor={`${n}-gotcha`}>_gotcha</label>
              <input
                id={`${n}-gotcha`}
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                value={stateR.honeypot}
                onChange={(e) => p("honeypot", e.target.value)}
              />
            </div>
            {stateS === "error" && (
              <p role="alert" className={postcardStyles.failed}>
                {N.error}
              </p>
            )}
            <div className={postcardStyles.actions}>
              {t ? (
                <button type="submit" className="btn btn-primary" disabled={stateS === "sending"}>
                  {stateS === "sending" ? N.sending : stateS === "error" ? N.retry : N.send}
                </button>
              ) : (
                <a className="btn btn-primary" href={v}>
                  {N.byEmailOnly}
                </a>
              )}
              {t && stateS === "error" && (
                <a className={postcardStyles.link} href={v}>
                  {N.emailInstead}
                </a>
              )}
            </div>
            <p className={postcardStyles.privacy}>{N.privacy}</p>
          </form>
          <div className={postcardStyles.back} inert={!f}>
            <div className={postcardStyles.stamp} aria-hidden="true">
              <Icon icon="envelope" size={26} />
              <span>{N.stamp}</span>
            </div>
            <p ref={lRef} tabIndex={-1} className={postcardStyles.sent} role="status">
              {f ? N.sent : ""}
            </p>
            <button type="button" className="btn btn-ghost" onClick={g}>
              {N.again}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
