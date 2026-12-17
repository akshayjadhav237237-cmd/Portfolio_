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
export function scrollIntoParent(e, t, n = 8) {
  let r = e.parentElement;
  while (r && !/(auto|scroll)/.test(getComputedStyle(r).overflowY)) {
    r = r.parentElement;
  }
  if (!r) {
    return;
  }
  let i = r.scrollTop + e.getBoundingClientRect().top - r.getBoundingClientRect().top - n;
  r.scrollTo({
    top: Math.max(0, i),
    behavior: t ? "smooth" : "auto",
  });
}
