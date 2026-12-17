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
import { content } from "./content/content.js";
import { parseHash } from "./routing/hash.js";
var INSIGHTS_SRC = "/_vercel/insights/script.js";
function pageviewFor(e) {
  let t = parseHash(e);
  if (t.debug || t.route === "lookdev") {
    return null;
  } else if (t.route === "text") {
    return {
      route: "/text",
      path: "/text",
    };
  } else if (t.stop) {
    if (t.item) {
      return {
        route: `/${t.stop}/[item]`,
        path: `/${t.stop}/${t.item}`,
      };
    } else {
      return {
        route: `/${t.stop}`,
        path: `/${t.stop}`,
      };
    }
  } else {
    return {
      route: "/",
      path: "/",
    };
  }
}
function nr(e) {
  let t = null;
  return (n, r = false) => {
    if (r) {
      return;
    }
    let i = pageviewFor(n);
    if (i && i.path !== t) {
      t = i.path;
      e(i);
    }
  };
}
function rr(e) {
  try {
    let t = new URL(e);
    t.hash = "";
    t.search = "";
    return t.href;
  } catch {
    return e;
  }
}
function ir(e) {
  if (!e.prod || e.host !== new URL(content.site.url).hostname) {
    return false;
  } else {
    return e.doNotTrack !== "1" && e.gpc !== true;
  }
}
var ar = null;
export function trackPageview(e = window.location.hash, t = false) {
  ar?.(e, t);
}
export function initAnalytics() {
  if (ar) {
    return;
  }
  let e = navigator;
  if (
    !ir({
      prod: true,
      host: window.location.hostname,
      doNotTrack: e.doNotTrack,
      gpc: e.globalPrivacyControl,
    })
  ) {
    return;
  }
  window.va ??= (...e) => {
    (window.vaq ??= []).push(e);
  };
  window.va("beforeSend", (e) => ({
    ...e,
    url: rr(e.url),
  }));
  ar = nr((e) => window.va?.("pageview", e));
  window.addEventListener("hashchange", () => trackPageview());
  window.addEventListener("popstate", () => trackPageview());
  trackPageview();
  let t = () => {
    let e = document.createElement("script");
    e.src = INSIGHTS_SRC;
    e.defer = true;
    e.dataset.disableAutoTrack = "1";
    document.head.appendChild(e);
  };
  if (document.readyState === "complete") {
    t();
  } else {
    window.addEventListener("load", t, {
      once: true,
    });
  }
}
