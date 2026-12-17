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
import { fill } from "../content/helpers.js";
export var un = {
  name: "",
  email: "",
  message: "",
  honeypot: "",
};
export var dn = {
  name: 80,
  email: 254,
  message: 2000,
};
// Set VITE_CONTACT_ENDPOINT (e.g. your own Formspree form URL) in .env to receive postcards;
// without it the postcard falls back to opening an email to you.
export function contactEndpoint(e = import.meta.env.VITE_CONTACT_ENDPOINT) {
  let t = e?.trim();
  if (t && /^https:\/\/\S+$/.test(t)) {
    return t;
  } else {
    return null;
  }
}
var pn = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export function validatePostcard(e, t) {
  let n = {};
  if (!e.name.trim()) {
    n.name = t.required;
  }
  if (e.email.trim()) {
    if (!pn.test(e.email.trim())) {
      n.email = t.badEmail;
    }
  } else {
    n.email = t.required;
  }
  if (!e.message.trim()) {
    n.message = t.required;
  }
  return n;
}
function hn(e, t) {
  return fill(t, {
    name: e.name.trim() || "…",
  });
}
export function gn(e, t, n) {
  let r = [e.name.trim(), e.email.trim()].filter(Boolean).join(", ");
  let i = r ? `${e.message.trim()}\r\n\r\n${r}` : e.message.trim();
  return `mailto:${t}?subject=${encodeURIComponent(hn(e, n))}&body=${encodeURIComponent(i)}`;
}
export async function sendPostcard(e, t, n, r = fetch) {
  if (e.honeypot.trim()) {
    return "dropped";
  }
  let i = await r(t, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      name: e.name.trim(),
      email: e.email.trim(),
      message: e.message.trim(),
      _subject: hn(e, n),
    }),
  });
  if (!i.ok) {
    throw Error(`Form service answered ${i.status}`);
  }
  return "sent";
}
