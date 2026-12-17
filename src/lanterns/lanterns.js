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
import { create } from "zustand";
import { content } from "../content/content.js";
import { fill } from "../content/helpers.js";
import { safeStorage } from "../state/visited.js";
export var LANTERN_LIMITS = {
  message: 80,
  name: 20,
  perDay: 3,
  shown: 30,
  body: 2048,
};
var LANTERN_PROBLEMS = ["empty", "long", "name", "link", "words", "rate", "down"];
var isLanternProblem = (e) => typeof e == "string" && LANTERN_PROBLEMS.includes(e);
var lt = /[\u00AD\u180E\u200B\u200E\u200F\u202A-\u202E\u2060-\u2064\u2066-\u2069\uFEFF]/g;
var ut = /[\u0000-\u001F\u007F-\u009F\u2028\u2029]/g;
function cleanText(e) {
  return e.normalize("NFC").replace(lt, "").replace(ut, " ").replace(/\s+/gu, " ").trim();
}
export var charCount = (e) => [...e].length;
var pt = /^[\p{L}\p{M}]+(?:[ '’.-]{1,2}[\p{L}\p{M}]+)*\.?$/u;
var mt = [
  /\b(?:https?|ftp)\s*:/i,
  /\bwww\s*\./i,
  RegExp(
    "[\\p{L}\\p{N}-]\\.(?:com|net|org|io|in|co|xyz|info|biz|ru|cn|app|dev|ly|gg|tk|ml|ga|cf|site|online|link|click|live|shop|store|top|club|tv|uk|ai)(?![\\p{L}\\p{N}])",
    "iu",
  ),
  /[^\s@]+@[^\s@]+\.[^\s@]+/u,
  /(?:^|[\s(])@[\p{L}\p{N}_.]{2,}/u,
  /\d(?:[\s().+-]*\d){9,}/,
];
var ht = (e) => mt.some((t) => t.test(e));
export function checkLantern(e) {
  let t = cleanText(e.message);
  let n = cleanText(e.name);
  if (t) {
    if (charCount(t) > LANTERN_LIMITS.message) {
      return {
        ok: false,
        problem: "long",
      };
    } else if (n && (charCount(n) > LANTERN_LIMITS.name || !pt.test(n))) {
      return {
        ok: false,
        problem: "name",
      };
    } else if (ht(t) || ht(n)) {
      return {
        ok: false,
        problem: "link",
      };
    } else {
      return {
        ok: true,
        message: t,
        name: n,
      };
    }
  } else {
    return {
      ok: false,
      problem: "empty",
    };
  }
}
var _t = (e) => typeof e == "string" && /^[A-Z]{2}$/.test(e);
function flagEmoji(e) {
  if (_t(e)) {
    return String.fromCodePoint(...[...e].map((e) => 127462 + e.charCodeAt(0) - 65));
  } else {
    return "";
  }
}
var yt = content.ui.lanterns;
if (typeof Intl !== "undefined" && "DisplayNames" in Intl) {
  new Intl.DisplayNames(["en"], {
    type: "region",
  });
}
export function lanternSignature(e) {
  if (e.waiting) {
    return yt.waiting;
  }
  let t = e.country ? flagEmoji(e.country) : "";
  return fill(yt.signature, {
    name: [e.name ?? yt.anonymous, t].filter(Boolean).join(" "),
  });
}
var xt = {
  key: "tpe.lanterns",
  keep: LANTERN_LIMITS.perDay,
  days: 14,
};
var St = 86400000;
function loadMine(e) {
  try {
    let t = e?.getItem(xt.key);
    let n = t ? JSON.parse(t) : [];
    if (Array.isArray(n)) {
      return n.filter(
        (e) =>
          typeof e?.id == "string" &&
          typeof e.message == "string" &&
          typeof e.at == "string" &&
          (e.name === null || typeof e.name == "string") &&
          (e.country === null || typeof e.country == "string"),
      );
    } else {
      return [];
    }
  } catch {
    return [];
  }
}
function saveMine(e, t) {
  try {
    e?.setItem(xt.key, JSON.stringify(t));
  } catch {}
}
function Tt(e, t, n) {
  let r = new Set((t ?? []).map((e) => e.id));
  return [...e]
    .filter(
      (e) => !r.has(e.id) && n - Date.parse(e.at) < xt.days * St && Date.parse(e.at) <= n + St,
    )
    .sort((e, t) => t.at.localeCompare(e.at))
    .slice(0, xt.keep);
}
export function mergeLanterns(e, t) {
  let n = new Set(e.map((e) => e.id));
  let r = t
    .filter((e) => !n.has(e.id))
    .map((e) => ({
      ...e,
      waiting: true,
    }));
  let i = [...e]
    .sort((e, t) => t.at.localeCompare(e.at))
    .map((e) => ({
      ...e,
      waiting: false,
    }));
  return [...r, ...i].slice(0, LANTERN_LIMITS.shown);
}
function parseLanterns(e) {
  let t = typeof e == "object" && e ? e.lanterns : undefined;
  if (Array.isArray(t)) {
    return t
      .flatMap((e) =>
        typeof e?.id == "string" && typeof e.message == "string" && typeof e.at == "string"
          ? [
              {
                id: e.id,
                message: e.message,
                name: typeof e.name == "string" && e.name ? e.name : null,
                country: _t(e.country) ? e.country : null,
                at: e.at,
              },
            ]
          : [],
      )
      .slice(0, LANTERN_LIMITS.shown);
  } else {
    return [];
  }
}
async function fetchLanterns(e = fetch) {
  let t = await e("/api/lanterns", {
    headers: {
      Accept: "application/json",
    },
  });
  if (!t.ok) {
    throw Error(`The lanterns API answered ${t.status}`);
  }
  return parseLanterns(await t.json());
}
export var LanternError = class extends Error {
  problem;
  constructor(e) {
    super(`Lantern refused: ${e}`);
    this.problem = e;
  }
};
export async function sendLantern(e, t = fetch) {
  let n;
  try {
    n = await t("/api/lantern", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(e),
    });
  } catch {
    throw new LanternError("down");
  }
  let r = await n.json().catch(() => null);
  let i = typeof r == "object" && r ? r : {};
  if (n.status === 201 && typeof i.id == "string") {
    return i.id;
  }
  throw new LanternError(isLanternProblem(i.error) ? i.error : n.status === 429 ? "rate" : "down");
}
var jt = safeStorage();
export var useLanterns = create()((e, t) => ({
  lit: [],
  mine: Tt(loadMine(jt), null, Date.now()),
  status: "idle",
  loadedAt: -Infinity,
  reading: null,
  composing: false,
  load: async (n = false) => {
    let r = t();
    if (
      r.status !== "loading" &&
      (!!n || r.status !== "ready" || !(performance.now() - r.loadedAt < 60000))
    ) {
      e({
        status: "loading",
      });
      try {
        let n = await fetchLanterns();
        let r = Tt(t().mine, n, Date.now());
        saveMine(jt, r);
        e({
          lit: n,
          mine: r,
          status: "ready",
          loadedAt: performance.now(),
        });
      } catch {
        e({
          status: "failed",
          loadedAt: performance.now(),
        });
      }
    }
  },
  addMine: (n) => {
    let r = Tt([n, ...t().mine], t().lit, Date.now());
    saveMine(jt, r);
    e({
      mine: r,
    });
  },
  read: (n) => {
    if (t().reading !== n) {
      e({
        reading: n,
      });
    }
  },
  askToWrite: () =>
    e({
      composing: true,
      reading: null,
    }),
  stopAsking: () => {
    if (t().composing) {
      e({
        composing: false,
      });
    }
  },
  fillSample: (t) => {
    let n = Date.now();
    e({
      lit: Array.from(
        {
          length: t,
        },
        (e, t) => ({
          id: `sample-${t}`,
          message: `Sample lantern ${t + 1} (only in this browser, from #debug)`,
          name: t % 3 == 0 ? null : `Visitor ${t + 1}`,
          country: t % 4 == 0 ? "IN" : null,
          at: new Date(n - t * 60000).toISOString(),
        }),
      ),
      status: "ready",
      loadedAt: performance.now(),
    });
  },
}));
