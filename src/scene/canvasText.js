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
import { CanvasTexture, SRGBColorSpace } from "three";
import { swatch, yr } from "../theme/palette.js";
export function W(e, t = "base") {
  return yr(swatch(e, t, "evening"));
}
export var Pu = {
  title: '"Sora Variable", system-ui, sans-serif',
  mono: '"JetBrains Mono Variable", ui-monospace, monospace',
};
export function Fu(e, t) {
  let n = document.createElement("canvas");
  n.width = e;
  n.height = t;
  let r = n.getContext("2d");
  let i = new CanvasTexture(n);
  i.colorSpace = SRGBColorSpace;
  i.anisotropy = 4;
  return {
    canvas: n,
    ctx: r,
    texture: i,
  };
}
export function Iu(e) {
  e.texture.needsUpdate = true;
}
export function Lu(e, t = ["600 32px", "700 32px"]) {
  let n = typeof document !== "undefined" ? document.fonts : undefined;
  if (!n) {
    return;
  }
  let r = t.flatMap((e) => [n.load(`${e} ${Pu.title}`), n.load(`${e} ${Pu.mono}`)]);
  Promise.all(r)
    .then(e)
    .catch(() => undefined);
}
export function Ru(e, t, n, r, i, a, o, s) {
  let c = a;
  for (e.font = `${o} ${c}px ${s}`; c > 8 && e.measureText(t).width > i;) {
    c -= 2;
    e.font = `${o} ${c}px ${s}`;
  }
  e.fillText(t, n, r);
}
export function zu(e, t, n, r, i, a) {
  e.beginPath();
  e.roundRect(t, n, r, i, a);
}
export var Bu = 0.12;
export var Vu = (() => {
  let e = [
    {
      w: 1.3,
      h: 1.35,
    },
    {
      w: 1.06,
      h: 1.35,
    },
    {
      w: 0.78,
      h: 0.6,
    },
  ];
  let t = Bu;
  return e.map((e) => {
    let n = {
      ...e,
      y0: t,
    };
    t += e.h;
    return n;
  });
})();
export var Hu = Vu[2].y0 + Vu[2].h;
export var Uu = {
  w: 1.18,
  h: 0.18,
  at: [0, 1.2, Vu[0].w / 2 + 0.035],
};
export var Wu = {
  w: 0.74,
  h: 0.4,
  y: Hu + 0.35,
  z: 0.035,
};
export var Gu = [-0.26, -0.13, 0, 0.13, 0.26];
