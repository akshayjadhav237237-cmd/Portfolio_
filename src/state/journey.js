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
import { isGalleryItem, isGalleryStop } from "../content/galleryNav.js";
import { loadVisited, saveVisited } from "./visited.js";
import { tn } from "../train/consist.js";
var STOPS = content.stops.map((e) => e.id);
var rn = content.stops.filter((e) => e.building === "observatory").map((e) => e.id);
export function an(e, t) {
  return STOPS[tn(STOPS.indexOf(e.destination ?? e.currentStop), t, STOPS.length)];
}
var on = (e, t) => (e.includes(t) ? e : [...e, t]);
var sn = (e, t) => isGalleryStop(e) && isGalleryItem(t);
var JOURNEY_START = {
  currentStop: STOPS[0],
  destination: null,
  screen: "landing",
  card: null,
  pendingItem: null,
  visited: [],
  framingRequests: 0,
  skill: null,
  mailFlights: 0,
  galleryOpen: false,
  cab: false,
  loop: null,
};
export var useJourney = create((e, t) => ({
  ...JOURNEY_START,
  visited: loadVisited(),
  travelTo: (n, r = null) => {
    let { currentStop, destination, screen, framingRequests, visited } = t();
    if (n === (destination ?? currentStop)) {
      if (destination) {
        e({
          pendingItem: r ?? t().pendingItem,
          screen: "journey",
          loop: null,
        });
        return;
      }
      e({
        screen: "journey",
        card: {
          stop: n,
          item: r,
        },
        visited: on(visited, n),
        framingRequests: framingRequests + 1,
        galleryOpen: (t().galleryOpen && isGalleryStop(n)) || sn(n, r),
      });
    } else {
      e({
        destination: n,
        pendingItem: r,
        card: null,
        screen: "journey",
        skill: null,
        galleryOpen: false,
        loop: null,
      });
      if (screen === "landing") {
        e({
          visited: on(visited, currentStop),
        });
      }
    }
  },
  arrive: (t) =>
    e((e) => {
      let n = e.loop !== null;
      let r = (e.loop?.left ?? 0) - 1;
      let i = e.screen === "journey" && !n;
      return {
        currentStop: t,
        destination: null,
        visited: on(e.visited, t),
        card: i
          ? {
              stop: t,
              item: e.pendingItem,
            }
          : null,
        pendingItem: null,
        galleryOpen: i && sn(t, e.pendingItem),
        loop:
          n && r > 0
            ? {
                left: r,
              }
            : null,
      };
    }),
  next: () => t().travelTo(an(t(), 1)),
  previous: () => t().travelTo(an(t(), -1)),
  land: (t, n = null) =>
    e((e) => ({
      currentStop: t,
      destination: null,
      screen: "journey",
      card: {
        stop: t,
        item: n,
      },
      pendingItem: null,
      visited: on(e.visited, t),
      skill: null,
      galleryOpen: sn(t, n),
      loop: null,
    })),
  startJourney: () => t().travelTo(STOPS[0]),
  showLanding: () =>
    e({
      screen: "landing",
      card: null,
      skill: null,
      galleryOpen: false,
      cab: false,
      loop: null,
    }),
  openCard: (n = null) => {
    let { destination, currentStop } = t();
    if (!destination) {
      e({
        screen: "journey",
        card: {
          stop: currentStop,
          item: n,
        },
      });
    }
  },
  closeCard: () =>
    e({
      card: null,
      galleryOpen: false,
    }),
  setCardItem: (n) => {
    let { card } = t();
    if (card && card.item !== n) {
      e({
        card: {
          ...card,
          item: n,
        },
        ...(sn(card.stop, n)
          ? {
              galleryOpen: true,
            }
          : {}),
      });
    }
  },
  resetJourney: () =>
    e({
      visited: [],
      skill: null,
    }),
  showSkill: (n) => {
    let { destination, currentStop, screen } = t();
    if (n === null || (destination === null && screen === "journey" && rn.includes(currentStop))) {
      e({
        skill: n,
      });
    }
  },
  sendMailPlane: () =>
    e((e) => ({
      mailFlights: e.mailFlights + 1,
    })),
  openGallery: (n = null) => {
    let { destination, currentStop, screen } = t();
    if (destination === null && screen === "journey" && isGalleryStop(currentStop)) {
      e({
        card: {
          stop: currentStop,
          item: isGalleryItem(n) ? n : null,
        },
        galleryOpen: true,
      });
    }
  },
  closeGallery: () => {
    let { card } = t();
    e({
      galleryOpen: false,
      card:
        card && sn(card.stop, card.item)
          ? {
              ...card,
              item: null,
            }
          : card,
    });
  },
  tapBuilding: (e, n = null) => {
    let { destination, currentStop, screen } = t();
    if (isGalleryStop(e) && destination === null && currentStop === e && screen === "journey") {
      t().openGallery();
    } else {
      t().travelTo(e, n);
    }
  },
  enterCab: () => {
    if (t().screen === "journey") {
      e({
        cab: true,
      });
    }
  },
  leaveCab: () =>
    e({
      cab: false,
      loop: null,
    }),
  rideLoop: () => {
    let { cab, destination, loop } = t();
    if (cab && destination === null && loop === null) {
      e({
        loop: {
          left: STOPS.length,
        },
        card: null,
        galleryOpen: false,
        skill: null,
      });
      t().loopLeg();
    }
  },
  stopLoop: () =>
    e({
      loop: null,
    }),
  loopLeg: () => {
    let n = t();
    if (n.loop !== null && n.destination === null) {
      e({
        destination: an(n, 1),
        pendingItem: null,
        card: null,
        skill: null,
        galleryOpen: false,
      });
    }
  },
}));
useJourney.subscribe((e, t) => {
  if (e.visited !== t.visited) {
    saveVisited(e.visited);
  }
});
