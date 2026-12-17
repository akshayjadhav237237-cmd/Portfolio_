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
import { Lo } from "./biomes.js";
import { Yo, cs, ds, fs, ms, ps } from "./height.js";
import { SHADES } from "../theme/palette.js";
import { hash3 } from "../three/random.js";
var Ur = {
  hollow: 0.09,
  crest: 0.09,
};
var Wr = [
  {
    from: -Infinity,
    paint: ["meadow", "light"],
  },
  {
    from: -0.32,
    paint: ["meadow", "base"],
  },
  {
    from: 0.22,
    paint: ["moss", "base"],
  },
  {
    from: 0.58,
    paint: ["leaf", "base"],
  },
];
var Gr = 0.07;
var Kr = [
  ["stone", "base"],
  ["sand", "dark"],
];
export function qr(e) {
  if (e < Yo.deep) {
    return ["deep", "base"];
  } else if (e < Yo.shallow) {
    return ["teal", "base"];
  } else {
    return ["teal", "light"];
  }
}
function Jr([e, t = "base"], n) {
  let r = Math.min(SHADES.length - 1, Math.max(0, SHADES.indexOf(t) + n));
  return [e, SHADES[r]];
}
var Yr = (e, t) => hash3(e, t, 2.9) - 0.5;
function Xr(e, t) {
  let n = ds(e) + Yr(t, 7.3) * 2 * Gr;
  let r = Wr[0].paint;
  for (let e of Wr) {
    if (n >= e.from) {
      r = e.paint;
    }
  }
  return r;
}
var Zr = ["moss", "base"];
function Qr(e, t, n, r) {
  if (t === "meadow") {
    if (e.mountain >= 0.35) {
      return Zr;
    } else {
      return Xr(e.dir, e.face);
    }
  } else if (ps(e.dir) + Yr(e.face, 3.7) * 0.12 > 0.3) {
    return r;
  } else {
    return n;
  }
}
function $r(e, t, n, r) {
  let i = e.elevation;
  if (e.terraces > 0.3) {
    let t = ms(e.dir, i) % Kr.length;
    return Kr[t < 0 ? t + Kr.length : t];
  }
  if (e.mountain >= 0.35) {
    if (i > 1.5 + r * 0.25) {
      return ["stone", "base"];
    } else {
      return Jr(n, 1);
    }
  } else if (e.cliff > 0.4 && i < Yo.cliffTop) {
    if (i > Yo.cliffLip) {
      return t;
    } else if (i > Yo.cliffSoil) {
      return ["soil", "base"];
    } else {
      return ["stone", "base"];
    }
  } else if (i < Yo.shore + 0.22) {
    return ["sand", "base"];
  } else {
    return Jr(t, 1);
  }
}
export function ei(e) {
  let t = e.elevation;
  if (t < 0) {
    return qr(t);
  }
  let { id, cells } = cs(e.weights, hash3(e.face, 4.1, 2.9));
  let i = e.flatness < Yo.steep;
  let a = cells.high[0] === "snow";
  let o = fs(e.dir);
  if (
    (t > (a ? Yo.snow : Yo.peakSnow) + o * 0.15 && e.flatness > Yo.snowSteep) ||
    (a && t > Yo.snowyLedge && !i)
  ) {
    return ["snow", "base"];
  }
  let s = t < Yo.shore && !i ? cells.shore : Qr(e, id, cells.main, cells.accent);
  let c;
  c = i
    ? $r(e, s, id === "meadow" ? Lo.accent : cells.accent, o)
    : t < Yo.shore
      ? cells.shore
      : t > Yo.high + o * 0.2
        ? cells.high
        : s;
  if (e.mountain < 0.3) {
    return c;
  }
  let l = e.curvature > Ur.hollow ? 1 : e.curvature < -Ur.crest ? -1 : 0;
  if (l === 0) {
    return c;
  } else {
    return Jr(c, l);
  }
}
