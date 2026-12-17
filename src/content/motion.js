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
export var motion = {
  camera: {
    toFollow: {
      duration: 0.7,
      ease: "power2.inOut",
    },
    toFraming: {
      duration: 1.1,
      ease: "power2.inOut",
    },
    toFree: {
      duration: 0.6,
      ease: "power2.out",
    },
    dock: {
      duration: 0.6,
      ease: "power2.inOut",
    },
    toCab: {
      duration: 1.2,
      ease: "power2.inOut",
    },
    cabLookHold: 1.5,
    cabLookBack: {
      duration: 0.8,
      ease: "power2.inOut",
    },
    cabGlance: 0.35,
  },
  trip: {
    shortCap: 2.2,
    longCap: 2.5,
    tunnelFromGaps: 2.5,
  },
  tunnel: {
    accelerate: 0.4,
    pop: {
      duration: 0.25,
      ease: "back.out(2.4)",
    },
    fadeOut: {
      duration: 0.25,
      ease: "power1.in",
    },
    dark: 0.06,
    fadeIn: {
      duration: 0.25,
      ease: "power2.in",
    },
    sink: {
      duration: 0.3,
      ease: "power2.in",
    },
    cruise: 16,
  },
  landing: {
    spin: 0.06,
  },
  crossfade: {
    duration: 0.3,
    ease: "power1.inOut",
  },
  wake: {
    pop: {
      start: 0,
      duration: 0.36,
      peak: 1.12,
    },
    colour: {
      start: 0.12,
      duration: 0.4,
    },
    lights: {
      start: 0.42,
      duration: 0.38,
    },
    smoke: 0.72,
    story: 0.86,
    figures: {
      start: 0.95,
      duration: 0.25,
    },
    total: 1.2,
    sleep: 0.45,
    reducedFade: 0.3,
  },
};
