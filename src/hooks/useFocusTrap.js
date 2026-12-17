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
import { useEffect } from "react";
var Yg =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
function Xg(e) {
  return [...e.querySelectorAll(Yg)].filter((e) => !e.hidden && e.offsetParent !== null);
}
var Zg = [];
export function useFocusTrap(e, t) {
  useEffect(() => {
    let n = e.current;
    if (!n) {
      return;
    }
    let r = {};
    Zg.push(r);
    let i =
      document.activeElement instanceof HTMLElement && !n.contains(document.activeElement)
        ? document.activeElement
        : null;
    n.focus({
      preventScroll: true,
    });
    let a = (e) => {
      if (Zg[Zg.length - 1] !== r) {
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault();
        t();
        return;
      }
      if (e.key !== "Tab") {
        return;
      }
      let i = Xg(n);
      if (i.length === 0) {
        e.preventDefault();
        n.focus();
        return;
      }
      let a = i[0];
      let o = i[i.length - 1];
      let s = document.activeElement;
      if (s instanceof Node && n.contains(s)) {
        if (e.shiftKey && (s === a || s === n)) {
          e.preventDefault();
          o.focus();
        } else if (!e.shiftKey && s === o) {
          e.preventDefault();
          a.focus();
        }
      } else {
        e.preventDefault();
        (e.shiftKey ? o : a).focus();
      }
    };
    document.addEventListener("keydown", a);
    return () => {
      Zg.splice(Zg.indexOf(r), 1);
      document.removeEventListener("keydown", a);
      if (i?.isConnected) {
        i.focus({
          preventScroll: true,
        });
      }
    };
  }, [e, t]);
}
