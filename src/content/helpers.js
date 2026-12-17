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
import { content } from "./content.js";
export var isTodo = (e) => typeof e == "string" && e.trimStart().startsWith("TODO:");
export function fill(e, t) {
  return e.replace(/\{(\w+)\}/g, (e, n) => (n in t ? String(t[n]) : e));
}
export var stopById = (e) => content.stops.find((t) => t.id === e);
var monthFormat = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
function formatMonth(e) {
  let t = /^(\d{4})-(\d{2})$/.exec(e);
  if (t) {
    return monthFormat.format(new Date(Date.UTC(Number(t[1]), Number(t[2]) - 1, 1)));
  } else {
    return e;
  }
}
export function formatSpan(e, t) {
  let n = formatMonth(t);
  if (!e) {
    return n;
  }
  let r = formatMonth(e);
  if (r === n) {
    return r;
  } else {
    return `${r} – ${n}`;
  }
}
export function findItem(e) {
  let t = content.jobs.find((t) => t.id === e);
  if (t) {
    return {
      kind: "job",
      job: t,
    };
  }
  let n = content.projects.find((t) => t.id === e);
  if (n) {
    return {
      kind: "project",
      project: n,
    };
  } else {
    return null;
  }
}
export function itemTitle(e) {
  let t = findItem(e);
  if (t) {
    if (t.kind === "job") {
      return t.job.company;
    } else {
      return t.project.shortName ?? t.project.name;
    }
  } else {
    return e;
  }
}
export function parentStopOf(e) {
  return content.stops.find((t) => t.childIds?.includes(e))?.id ?? null;
}
