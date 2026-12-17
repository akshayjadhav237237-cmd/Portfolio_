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
export var Z = {
  desktopFrom: 1024,
  tabletFrom: 768,
  share: 0.34,
  min: 340,
  max: 460,
  tabletShare: 0.44,
  gap: 24,
  shortBelow: 500,
  shortGap: 12,
  snaps: [0.4, 0.9],
  closeBelowPeek: 0.6,
  flick: 0.8,
  sheetSubjectY: 0.38,
};
function Ua(e, t) {
  return t < Z.shortBelow && e >= t;
}
export function Wa(e, t = Infinity) {
  let n = Ua(e, t);
  if (e >= Z.desktopFrom) {
    let t = Math.min(Z.max, Math.max(Z.min, e * Z.share));
    return {
      kind: "side",
      cardWidth: t,
      footprint: t + Z.gap * 2,
    };
  }
  if (e >= Z.tabletFrom || n) {
    let t = e * Z.tabletShare;
    return {
      kind: "side",
      cardWidth: t - (n ? Z.shortGap : Z.gap) * 2,
      footprint: t,
    };
  }
  return {
    kind: "sheet",
  };
}
export function Ga(e, t, n = 6) {
  if (Math.hypot(e, t) < n) {
    return null;
  } else if (Math.abs(e) > Math.abs(t)) {
    return "x";
  } else {
    return "y";
  }
}
export function Ka(e, t, n) {
  let [r, i] = Z.snaps;
  if (t > Z.flick) {
    if (e < r - 0.02) {
      return r;
    } else {
      return i;
    }
  } else if (t < -Z.flick) {
    if (e > r + 0.05) {
      return r;
    } else if (e > n + 0.03) {
      return n;
    } else {
      return 0;
    }
  } else if (e < n * Z.closeBelowPeek) {
    return 0;
  } else {
    return [n, r, i].reduce((t, n) => (Math.abs(e - n) < Math.abs(e - t) ? n : t));
  }
}
