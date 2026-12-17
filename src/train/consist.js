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
export var CAR_SCALE = 0.8;
export var Ut = 0.78;
export var Wt = 0.42000000000000004;
var Gt = 0.42;
export var CARS = [
  {
    kind: "engine",
    front: 1.45,
    rear: 1.34,
    wheels: [
      {
        x: -0.55,
        r: 0.24,
        driving: true,
      },
      {
        x: 0,
        r: 0.24,
        driving: true,
      },
      {
        x: 0.5,
        r: 0.24,
        driving: true,
      },
      {
        x: 0.98,
        r: 0.13,
        driving: false,
      },
    ],
  },
  {
    kind: "goods",
    front: 0.97,
    rear: 0.97,
    wheels: [
      {
        x: -0.48,
        r: 0.19,
        driving: false,
      },
      {
        x: 0.48,
        r: 0.19,
        driving: false,
      },
    ],
  },
  {
    kind: "coach",
    front: 0.97,
    rear: 0.97,
    wheels: [
      {
        x: -0.48,
        r: 0.19,
        driving: false,
      },
      {
        x: 0.48,
        r: 0.19,
        driving: false,
      },
    ],
  },
];
export var ENGINE = {
  stack: [1.05, 1.62, 0],
  headlamp: [1.55, 1.26, 0],
  crank: 0.55,
  drivingRadius: 0.24,
};
export var CAR_OFFSETS = CARS.reduce((e, t, n) => {
  if (n === 0) {
    return [0];
  }
  let r = CARS[n - 1];
  e.push(e[n - 1] - (r.rear + Gt + t.front) * CAR_SCALE);
  return e;
}, []);
export var Yt = CARS[0].front * CAR_SCALE;
export var Xt = CAR_OFFSETS[CAR_OFFSETS.length - 1] - CARS[CARS.length - 1].rear * CAR_SCALE;
export var TRAIN_CENTRE = -(Yt + Xt) / 2;
export var Qt = Gt * 0.3 * CAR_SCALE;
export function $t(e, t) {
  let n = e % t;
  if (n < 0) {
    return n + t;
  } else {
    return n;
  }
}
export function j(e, t, n) {
  let r = $t(t - e, n);
  if (r > n / 2) {
    r -= n;
  }
  return r;
}
export function en(e, t) {
  return $t(e + TRAIN_CENTRE, t);
}
export function tn(e, t, n) {
  return (((e + t) % n) + n) % n;
}
