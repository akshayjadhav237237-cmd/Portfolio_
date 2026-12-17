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
export var TIERS = ["low", "medium", "high"];
export var TIER_SETTINGS = {
  high: {
    dpr: 1.5,
    shadowMap: 2048,
    bloom: true,
    msaa: [4, 2],
    scatterStride: 1,
    storiesEverywhere: true,
    glass: true,
  },
  medium: {
    dpr: 1.25,
    shadowMap: 1024,
    bloom: true,
    msaa: [2, 2],
    scatterStride: 1,
    storiesEverywhere: true,
    glass: true,
  },
  low: {
    dpr: 1,
    shadowMap: 0,
    bloom: false,
    msaa: [0, 0],
    scatterStride: 2,
    storiesEverywhere: false,
    glass: false,
  },
};
export function initialTier(e) {
  if (e) {
    return "medium";
  } else {
    return "high";
  }
}
export function tierDpr(e, t) {
  return Math.min(t > 0 ? t : 1, TIER_SETTINGS[e].dpr);
}
export function tierMsaa(e, t) {
  let [n, r] = TIER_SETTINGS[e].msaa;
  if (t <= 1.25) {
    return n;
  } else {
    return r;
  }
}
export function isTier(e) {
  return typeof e == "string" && TIERS.includes(e);
}
export function dprRange(e, t) {
  let n = e ? 28 : 45;
  return [n, Math.max(n + 10, Math.min(55, t * 0.92))];
}
var tierIndex = (e) => TIERS.indexOf(e);
export function createTierState(e) {
  return {
    start: e,
    tier: e,
    lowest: e,
    flips: 0,
    settled: false,
  };
}
export function stepDown(e) {
  if (e.settled || e.tier === "low") {
    return e;
  }
  let t = TIERS[tierIndex(e.tier) - 1];
  return settleTier({
    ...e,
    tier: t,
    lowest: tierIndex(t) < tierIndex(e.lowest) ? t : e.lowest,
    flips: e.flips + (e.tier === e.lowest ? 0 : 1),
  });
}
export function stepUp(e) {
  if (e.settled || tierIndex(e.tier) >= tierIndex(e.start)) {
    return e;
  } else {
    return settleTier({
      ...e,
      tier: TIERS[tierIndex(e.tier) + 1],
      flips: e.flips + 1,
    });
  }
}
function settleTier(e) {
  if (e.flips >= 3) {
    return {
      ...e,
      tier: e.lowest,
      settled: true,
    };
  } else {
    return e;
  }
}
