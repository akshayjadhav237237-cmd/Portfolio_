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
import { content } from "../content/content.js";
import { fill } from "../content/helpers.js";
import { useReducedMotion } from "../hooks/useReducedMotion.js";
import {
  LANTERN_LIMITS,
  LanternError,
  charCount,
  checkLantern,
  sendLantern,
  useLanterns,
} from "../lanterns/lanterns.js";
import { scrollIntoParent } from "./scrollIntoView.js";
import lanternStyles from "./Lanterns.module.css";
import postcardStyles from "./Postcard.module.css";
var _ = content.ui.lanterns;
var v = (e) =>
  e === "long"
    ? fill(_.errors.long, {
        max: LANTERN_LIMITS.message,
      })
    : _.errors[e];
function LanternForm({ onClose, reveal = false }) {
  let n = useId();
  let [stateM, setStateM] = useState("");
  let [stateB, setStateB] = useState("");
  let [stateS, setStateS] = useState(false);
  let [stateW, setStateW] = useState("");
  let [stateE, setStateE] = useState("idle");
  let [stateO, setStateO] = useState(null);
  let ARef = useRef(null);
  let jRef = useRef(null);
  let MRef = useRef(null);
  let NRef = useRef(null);
  let PRef = useRef(reveal);
  let F = useReducedMotion();
  let IRef = useRef(!F);
  useEffect(() => {
    ARef.current?.focus({
      preventScroll: PRef.current,
    });
    if (PRef.current && NRef.current) {
      scrollIntoParent(NRef.current, IRef.current);
    }
  }, []);
  useEffect(() => {
    if (stateE === "sent") {
      MRef.current?.focus();
    }
  }, [stateE]);
  let L = charCount(stateM.trim());
  let R = L > LANTERN_LIMITS.message;
  let z = (e) => {
    setStateO(e);
    (e === "name" ? jRef : ARef).current?.focus();
  };
  let B = async (e) => {
    e.preventDefault();
    if (stateE === "sending") {
      return;
    }
    let t = checkLantern({
      message: stateM,
      name: stateB,
    });
    if (!t.ok) {
      return z(t.problem);
    }
    setStateO(null);
    if (stateW.trim()) {
      return setStateE("sent");
    }
    setStateE("sending");
    try {
      let e = await sendLantern({
        message: t.message,
        name: t.name,
        flag: stateS,
        website: stateW,
      });
      useLanterns.getState().addMine({
        id: e,
        message: t.message,
        name: t.name || null,
        country: null,
        at: new Date().toISOString(),
      });
      setStateE("sent");
    } catch (e) {
      setStateE("idle");
      z(e instanceof LanternError ? e.problem : "down");
    }
  };
  let V = () => {
    setStateM("");
    setStateO(null);
    setStateE("idle");
    requestAnimationFrame(() => ARef.current?.focus());
  };
  if (stateE === "sent") {
    return (
      <div className={lanternStyles.sent}>
        <p ref={MRef} tabIndex={-1} role="status" className={lanternStyles.sentLine}>
          {_.sent}
        </p>
        <div className={postcardStyles.actions}>
          <button type="button" className="btn btn-ghost" onClick={V}>
            {_.another}
          </button>
          <button type="button" className={lanternStyles.toggle} onClick={onClose}>
            {_.done}
          </button>
        </div>
      </div>
    );
  }
  let H = stateE === "sending";
  let U = `${n}-error`;
  let W = `${n}-counter`;
  return (
    <form
      ref={NRef}
      className={lanternStyles.form}
      onSubmit={B}
      noValidate={true}
      aria-busy={H || undefined}
    >
      <div className={postcardStyles.field}>
        <label htmlFor={`${n}-message`}>{_.message}</label>
        <textarea
          ref={ARef}
          id={`${n}-message`}
          name="message"
          rows={2}
          value={stateM}
          required={true}
          disabled={H}
          className={postcardStyles.input}
          aria-invalid={stateO && stateO !== "name" ? true : undefined}
          aria-describedby={[W, stateO && stateO !== "name" ? U : ""].filter(Boolean).join(" ")}
          onChange={(e) => setStateM(e.target.value)}
        />
        <p id={W} className={lanternStyles.counter} data-over={R || undefined}>
          {fill(_.counter, {
            n: L,
            max: LANTERN_LIMITS.message,
          })}
        </p>
      </div>
      <div className={postcardStyles.field}>
        <label htmlFor={`${n}-name`}>{_.name}</label>
        <input
          ref={jRef}
          id={`${n}-name`}
          name="name"
          type="text"
          autoComplete="given-name"
          maxLength={LANTERN_LIMITS.name * 2}
          value={stateB}
          disabled={H}
          className={postcardStyles.input}
          aria-invalid={stateO === "name" || undefined}
          aria-describedby={stateO === "name" ? U : undefined}
          onChange={(e) => setStateB(e.target.value)}
        />
      </div>
      <label className={lanternStyles.check}>
        <input
          type="checkbox"
          checked={stateS}
          disabled={H}
          onChange={(e) => setStateS(e.target.checked)}
        />
        <span>{_.flag}</span>
      </label>
      <div className={postcardStyles.honeypot} aria-hidden="true">
        <label htmlFor={`${n}-website`}>Website</label>
        <input
          id={`${n}-website`}
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={stateW}
          onChange={(e) => setStateW(e.target.value)}
        />
      </div>
      {stateO && (
        <p id={U} role="alert" className={postcardStyles.error}>
          {v(stateO)}
        </p>
      )}
      <div className={postcardStyles.actions}>
        <button type="submit" className="btn btn-primary" disabled={H}>
          {H ? _.sending : _.send}
        </button>
        <button type="button" className={lanternStyles.toggle} onClick={onClose} disabled={H}>
          {_.cancel}
        </button>
      </div>
      <p className={postcardStyles.privacy}>{_.privacy}</p>
    </form>
  );
}
export default LanternForm;
