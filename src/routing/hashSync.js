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
import { trackPageview } from "../analytics.js";
import { parseHash, replaceHash } from "./hash.js";
import { C_, T_ } from "../scene/DebugView.jsx";
import { useJourney } from "../state/journey.js";
import { jumpToStop } from "../train/runtime.js";
var N_ = null;
var P_ = (e) => !!e.view || !!C_(e.frame);
export function initHashSync(e = window.location.hash) {
  N_ = e;
  let t = parseHash(e);
  T_(e);
  let n = useJourney.getState();
  if (P_(t)) {
    useJourney.setState({
      screen: "journey",
      card: null,
    });
  } else if (t.stop) {
    jumpToStop(t.stop);
    n.land(t.stop, t.item ?? null);
  } else {
    n.showLanding();
  }
}
function I_(e = window.location.hash) {
  if (e === N_) {
    return;
  }
  N_ = e;
  T_(e);
  let t = parseHash(e);
  if (t.route !== "planet" || P_(t)) {
    return;
  }
  let n = useJourney.getState();
  if (t.stop) {
    n.travelTo(t.stop, t.item ?? null);
  } else {
    n.showLanding();
  }
}
function L_(e) {
  if (e.screen !== "journey" || e.destination) {
    return null;
  } else {
    return {
      stop: e.currentStop,
      item: e.card?.item ?? null,
    };
  }
}
function R_(e, t) {
  if (e || t) {
    return "replace";
  } else {
    return "push";
  }
}
function z_(e, t) {
  let n = parseHash(window.location.hash);
  if (P_(n)) {
    return;
  }
  let r = L_(e);
  if (!r || (n.stop === r.stop && (n.item ?? null) === r.item)) {
    return;
  }
  let i = e.loop !== null || (t?.loop ?? null) !== null;
  let a = n.stop === r.stop;
  replaceHash(
    {
      kind: "stop",
      stop: r.stop,
      item: r.item,
    },
    R_(a, i),
  );
  N_ = window.location.hash;
  trackPageview(N_, i && !a);
}
export function syncHash() {
  let e = () => I_();
  window.addEventListener("hashchange", e);
  window.addEventListener("popstate", e);
  let t = useJourney.subscribe(z_);
  z_(useJourney.getState());
  return () => {
    window.removeEventListener("hashchange", e);
    window.removeEventListener("popstate", e);
    t();
  };
}
