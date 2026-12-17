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
import { Vector3 } from "three";
import { ra } from "../math/sphere.js";
export var hs = [
  {
    id: "pond",
    stop: "home",
    out: 8,
    along: -7,
  },
  {
    id: "jetty",
    stop: "about",
    out: 9.5,
    along: -4.5,
  },
  {
    id: "cricket",
    stop: "education",
    out: 6.35,
    along: -2.3,
  },
  {
    id: "lanternHill",
    stop: "contact",
    out: 7,
    along: -3.1,
  },
];
export var gs = {
  waterRadius: 1.25,
  shelfRadius: 2.2,
  falloff: 1.3,
  depth: 0.32,
  freeboard: 0.07,
};
export var _s = {
  deck: 0.2,
  maxLength: 2.8,
  minLength: 1.6,
  width: 0.5,
};
export var $ = {
  long: 2.2,
  short: 1.55,
  margin: 0.8,
  falloff: 1,
};
var vs = {
  radius: 1.9,
  rise: 0.75,
  shotWeight: 0.45,
};
export var ys = {
  u: 0.2,
  v: 2.3,
  turn: 50,
  clear: 0.75,
};
function bs(e) {
  let t = e / vs.radius;
  if (t >= 1) {
    return 0;
  } else {
    return vs.rise * (1 - t * t) ** 2;
  }
}
export function xs(e, t, n) {
  let r = n / Math.max(0.000001, t.dot(e.centre));
  return {
    x: t.dot(e.east) * r,
    y: t.dot(e.north) * r,
  };
}
export function Ss(e, t, n, r, i = new Vector3()) {
  return i
    .copy(e.centre)
    .addScaledVector(e.east, t / r)
    .addScaledVector(e.north, n / r)
    .normalize();
}
export function Cs(e) {
  return (
    gs.waterRadius *
    (1 + Math.sin(e * 3 + 1.3) * 0.1 + Math.sin(e * 5 + 0.4) * 0.06 + Math.sin(e * 7 + 2.2) * 0.03)
  );
}
var ws = (e, t, n) => {
  let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
  return r * r * (3 - r * 2);
};
function Ts(e, t, n) {
  let r = Math.hypot(t.x, t.y);
  let i = 1 - ws(gs.shelfRadius, gs.shelfRadius + gs.falloff, r);
  if (i <= 0) {
    return {
      height: n,
      weight: 0,
    };
  }
  let a = n + (e.level - n) * i;
  let o = r / Cs(Math.atan2(t.y, t.x));
  let s = e.waterLevel - 0.05;
  if (o < 1) {
    a = s - gs.depth * (1 - o * o);
  } else if (o < 1.3) {
    a = s + (a - s) * ws(1, 1.3, o);
  }
  return {
    height: a,
    weight: i,
  };
}
function Es(e, t) {
  let n = e.heading;
  let r = e.across;
  return {
    u: t.x * n.dot(e.east) + t.y * n.dot(e.north),
    v: t.x * r.dot(e.east) + t.y * r.dot(e.north),
  };
}
export function Ds(e, t, n, r, i = new Vector3()) {
  return i
    .copy(e.centre)
    .addScaledVector(e.heading, t / r)
    .addScaledVector(e.across, n / r)
    .normalize();
}
function Os(e, t, n, r) {
  let i = Math.hypot(e / n, t / r);
  if (i <= 1) {
    return 0;
  } else {
    return Math.hypot(e, t) * (1 - 1 / i);
  }
}
function ks(e, t, n) {
  let { u, v } = Es(e, t);
  let a = 1 - ws(0, $.falloff, Os(u, v, $.long + $.margin, $.short + $.margin));
  if (a <= 0) {
    return {
      height: n,
      weight: 0,
    };
  } else {
    return {
      height: n + (e.level - n) * a,
      weight: a,
    };
  }
}
function As(e, t) {
  let n = bs(Math.hypot(e.x, e.y));
  return {
    height: t + n,
    weight: +(n > 0),
    rough: true,
  };
}
export function js(e, t, n) {
  if (e.spec.id === "pond") {
    return Ts(e, t, n);
  } else if (e.spec.id === "cricket") {
    return ks(e, t, n);
  } else if (e.spec.id === "lanternHill") {
    return As(t, n);
  } else {
    return {
      height: n,
      weight: 0,
    };
  }
}
export function Ms(e) {
  if (e.spec.id === "pond") {
    return gs.shelfRadius + gs.falloff;
  } else if (e.spec.id === "cricket") {
    return $.long + $.margin + $.falloff;
  } else if (e.spec.id === "lanternHill") {
    return vs.radius;
  } else {
    return 0;
  }
}
export function Ns(e, t, n) {
  let r = n.radius;
  return e.map((e) => {
    let i = t.find((t) => t.stop.id === e.stop);
    if (!i) {
      throw Error(`Landmark ${e.id}: unknown stop ${e.stop}`);
    }
    let { frame, side } = i;
    let s = frame.position
      .clone()
      .addScaledVector(frame.right, side * e.out)
      .addScaledVector(frame.forward, e.along)
      .normalize();
    let [c, l] = ra(s);
    let u = {
      spec: e,
      centre: s,
      east: c,
      north: l,
      keepOut: 0,
      level: 0,
      waterLevel: 0,
    };
    if (e.id === "cricket") {
      let e = (e) => e.clone().addScaledVector(s, -e.dot(s)).normalize();
      u.level = u.waterLevel = i.height;
      u.heading = e(frame.forward);
      let t = e(frame.right.clone().multiplyScalar(-side));
      u.across = t.addScaledVector(u.heading, -t.dot(u.heading)).normalize();
      u.keepOut = $.long + $.margin;
      return u;
    }
    if (e.id === "lanternHill") {
      u.level = n.heightAt(s) + vs.rise;
      u.keepOut = vs.radius * 0.95;
      let e = (e) => e.clone().addScaledVector(s, -e.dot(s)).normalize();
      u.heading = e(frame.forward);
      let t = e(frame.right.clone().multiplyScalar(-side));
      u.across = t.addScaledVector(u.heading, -t.dot(u.heading)).normalize();
      let i = xs(u, Ds(u, ys.u, ys.v, r), r);
      u.clear = [
        {
          x: i.x,
          y: i.y,
          r: ys.clear,
        },
      ];
      return u;
    }
    if (e.id === "pond") {
      let e = 0;
      let t = 0;
      for (let i = 0; i < 16; i++) {
        for (let a of [0, 1, 2]) {
          let o = (i / 16) * Math.PI * 2;
          e += n.heightAt(Ss(u, Math.cos(o) * a, Math.sin(o) * a, r));
          t++;
        }
      }
      u.level = Math.min(1.2, Math.max(0.3, e / t));
      u.waterLevel = u.level - gs.freeboard;
      u.keepOut = gs.shelfRadius + 0.4;
      return u;
    }
    let d = {
      score: -Infinity,
      heading: new Vector3(),
      run: 0,
    };
    for (let e = 0; e < 32; e++) {
      let t = (e / 32) * Math.PI * 2;
      let i = Math.cos(t);
      let a = Math.sin(t);
      let o = 0;
      for (let e = 0.6; e <= 4.6 && !(n.heightAt(Ss(u, i * e, a * e, r)) > -0.08); e += 0.2) {
        o = e;
      }
      let s = 0;
      for (let e = 0.4; e <= 1.6; e += 0.4) {
        if (n.heightAt(Ss(u, -i * e, -a * e, r)) > 0.05) {
          s++;
        }
      }
      let f = o + s * 0.3;
      if (o > 0 && f > d.score) {
        d = {
          score: f,
          heading: c.clone().multiplyScalar(i).addScaledVector(l, a),
          run: o,
        };
      }
    }
    if (d.run <= 0) {
      throw Error(`Landmark ${e.id}: no open water near ${e.stop}`);
    }
    let f = d.heading.dot(c);
    let p = d.heading.dot(l);
    let m = 0;
    while (m < 3 && n.heightAt(Ss(u, f * m, p * m, r)) > _s.deck - 0.04) {
      m += 0.05;
    }
    let h = Ss(u, f * m, p * m, r);
    let [g, _] = ra(h);
    let v = {
      spec: e,
      centre: h,
      east: g,
      north: _,
      keepOut: 0,
      level: _s.deck,
      waterLevel: 0,
    };
    v.heading = d.heading.clone().addScaledVector(h, -d.heading.dot(h)).normalize();
    v.length = Math.min(_s.maxLength, Math.max(_s.minLength, d.run - m - 0.3));
    v.keepOut = v.length + 1.4;
    return v;
  });
}
export var Ps = {
  ring: 1.4,
  top: 0.85,
};
export function Fs(e, t) {
  if (e.spec.id === "lanternHill") {
    let n = e.level - vs.rise;
    let r = (n, r, i) => Ss(e, n, r, t).multiplyScalar(t + i);
    let i = [r(0, 0, e.level + Ps.top)];
    for (let e = 0; e < 8; e++) {
      let t = (e / 8) * Math.PI * 2;
      i.push(r(Math.cos(t) * Ps.ring, Math.sin(t) * Ps.ring, n + bs(Ps.ring) + Ps.top));
    }
    return {
      centre: r(0, 0, e.level),
      points: i,
      weight: vs.shotWeight,
    };
  }
  if (e.spec.id !== "cricket") {
    return null;
  }
  let n = (n, r, i) => Ds(e, n, r, t).multiplyScalar(t + e.level + i);
  let r = [];
  for (let e = 0; e < 12; e++) {
    let t = (e / 12) * Math.PI * 2;
    r.push(n(Math.cos(t) * $.long, Math.sin(t) * $.short, 0.05));
  }
  r.push(n($.long + 0.3, 0, 0.45), n(-$.long - 0.3, 0, 0.45), n(0, -$.short - 0.45, 0.6));
  return {
    centre: n(0, 0, 0),
    points: r,
  };
}
export function Is(e, t, n) {
  for (let r of e) {
    let e = Math.max(r.keepOut, ...(r.clear ?? []).map((e) => Math.hypot(e.x, e.y) + e.r));
    if (t.dot(r.centre) < Math.cos(e / n)) {
      continue;
    }
    let i = xs(r, t, n);
    if (
      Math.hypot(i.x, i.y) < r.keepOut ||
      r.clear?.some((e) => Math.hypot(i.x - e.x, i.y - e.y) < e.r)
    ) {
      return 1;
    }
  }
  return 0;
}
