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
import { useEffect, useMemo } from "react";
import { Fragment } from "react/jsx-runtime";
import { BoxGeometry, BufferAttribute, BufferGeometry, CylinderGeometry, Vector3 } from "three";
import { tw } from "../models/props.js";
import { Oo } from "../planet/config.js";
import { $, Ds, _s } from "../planet/landmarks.js";
import { bi } from "../planet/rocks.js";
import { Bs } from "../planet/swamp.js";
import { Mo, jo } from "../planet/vegetation.js";
import { $s, Js, Ys, heightAt } from "../planet/world.js";
import { CullGroup } from "./Chunked.jsx";
import { InstancedProps } from "./InstancedProps.jsx";
import { Yy, convexHull, mergeParts, paint, paintFaces, roundedBox } from "../three/geometry.js";
import { HS, RS, WS } from "../three/materials.js";
import { mulberry32 } from "../three/random.js";
var Q = {
  stripes: 10,
  rows: 4,
  boundary: 36,
  rope: 0.05,
  lift: {
    field: 0.02,
    rope: 0.032,
    pitch: 0.04,
  },
  pitch: {
    length: 0.9,
    width: 0.17,
  },
  stumps: 0.42,
  sightscreen: {
    gap: 0.3,
    width: 0.9,
    height: 0.34,
    raised: 0.09,
  },
  pavilion: {
    u: 0.35,
    out: 0.45,
  },
  scoreboard: {
    u: -1.3,
    out: 0.35,
  },
};
var ih = [
  ["meadow", "base"],
  ["moss", "light"],
];
function ah() {
  let e = $.long;
  let t = [-e, e];
  for (let n = 1; n < Q.stripes; n++) {
    t.push(-e + (e * 2 * n) / Q.stripes);
  }
  let n = Q.boundary / 2;
  for (let r = 1; r < n; r++) {
    t.push(e * Math.cos((r / n) * Math.PI));
  }
  t.sort((e, t) => e - t);
  return t.filter((e, n) => n === 0 || e - t[n - 1] > 0.0001);
}
var oh = (e) => $.short * Math.sqrt(Math.max(0, 1 - (e / $.long) ** 2));
function sh(e, t) {
  let n = [];
  let r = [];
  let i = e.centre;
  let a = (n, r, i) => Ds(e, n, r, t).multiplyScalar(t + e.level + i);
  let o = (e, t, a, o) => {
    let s = t.clone().sub(e).cross(a.clone().sub(e));
    if (!(s.lengthSq() < 1e-12)) {
      for (let r of s.dot(i) >= 0 ? [e, t, a] : [e, a, t]) {
        n.push(r.x, r.y, r.z);
      }
      r.push(o);
    }
  };
  let s = (e, t, n, r, i) => {
    o(e, t, n, i);
    o(e, n, r, i);
  };
  let c = $.long;
  let l = (c * 2) / Q.stripes;
  let u = ah();
  for (let e = 0; e < u.length - 1; e++) {
    let t = u[e];
    let n = u[e + 1];
    let r = ih[Math.min(Q.stripes - 1, Math.floor(((t + n) / 2 + c) / l)) % 2];
    let i = oh(t);
    let o = oh(n);
    for (let e = 0; e < Q.rows; e++) {
      let c = -1 + (e * 2) / Q.rows;
      let l = -1 + ((e + 1) * 2) / Q.rows;
      let u = Q.lift.field;
      s(a(t, i * c, u), a(n, o * c, u), a(n, o * l, u), a(t, i * l, u), r);
    }
  }
  let d = Q.boundary;
  let f = (e, t) => {
    let n = (e / d) * Math.PI * 2;
    return a(Math.cos(n) * (c - t), Math.sin(n) * ($.short - t), Q.lift.rope);
  };
  for (let e = 0; e < d; e++) {
    s(f(e, Q.rope), f(e + 1, Q.rope), f(e + 1, 0), f(e, 0), ["snow", "base"]);
  }
  let p = new BufferGeometry();
  p.setAttribute("position", new BufferAttribute(new Float32Array(n), 3));
  p.computeVertexNormals();
  paintFaces(p, (e) => r[e]);
  let { length, width } = Q.pitch;
  let g = jo(Ds(e, 0, 0, t), e.level + Q.lift.pitch - 0.006, t, e.heading);
  let _ = [
    paint(new BoxGeometry(width, 0.012, length), ["sand", "light"]),
    ...[-1, 1].map((e) =>
      paint(new BoxGeometry(width * 1.5, 0.012, 0.016), ["snow", "base"], {
        at: [0, 0.004, e * (Q.stumps - 0.07)],
      }),
    ),
  ].map((e) => {
    let t = Mo(e, g);
    e.dispose();
    return t;
  });
  return mergeParts([p, ..._]);
}
function ch() {
  return mergeParts(
    [-0.028, 0, 0.028].map((e) =>
      paint(new BoxGeometry(0.014, 0.1, 0.014), ["cream", "light"], {
        at: [e, 0.05, 0],
      }),
    ),
  );
}
function lh() {
  let { width, height, raised } = Q.sightscreen;
  return mergeParts([
    paint(new BoxGeometry(width, height, 0.05), ["snow", "base"], {
      at: [0, raised + height / 2, 0],
    }),
    ...[-1, 1].map((t) =>
      paint(new BoxGeometry(0.04, raised, 0.04), ["iron", "base"], {
        at: [t * width * 0.4, raised / 2, 0],
      }),
    ),
  ]);
}
function uh() {
  let e = [
    paint(new BoxGeometry(0.58, 0.3, 0.05), ["iron", "base"], {
      at: [0, 0.4, 0],
    }),
    ...[-1, 1].map((e) =>
      paint(new BoxGeometry(0.04, 0.26, 0.04), ["wood-dark", "base"], {
        at: [e * 0.22, 0.13, 0],
      }),
    ),
  ];
  for (let t of [0.46, 0.34]) {
    for (let n of [-0.17, 0, 0.17]) {
      e.push(
        paint(new BoxGeometry(0.11, 0.08, 0.012), ["cream", "light"], {
          at: [n, t, 0.03],
        }),
      );
    }
  }
  return mergeParts(e);
}
function dh() {
  let e = [];
  for (let t of [-0.5, 0.5]) {
    for (let n of [-0.28, 0.32]) {
      e.push(new Vector3(t, 0.4, n));
    }
  }
  for (let t of [-0.22, 0.22]) {
    e.push(new Vector3(t, 0.62, 0.02));
  }
  return mergeParts([
    paint(new BoxGeometry(0.86, 0.04, 0.6), ["stone", "light"], {
      at: [0, 0.02, 0.02],
    }),
    paint(new BoxGeometry(0.8, 0.38, 0.46), ["cream", "base"], {
      at: [0, 0.21, 0],
    }),
    paint(new BoxGeometry(0.5, 0.24, 0.02), ["wood-dark", "base"], {
      at: [0, 0.16, 0.23],
    }),
    paint(convexHull(e), (e, { normal }) =>
      normal.y < -0.5 ? ["cream", "dark"] : ["roof", "base"],
    ),
  ]);
}
function fh(e, t) {
  let n = t;
  let r = $.long;
  let i = $.short;
  let a = [];
  let o = (t, r, i, o) => a.push(Mo(t, jo(Ds(e, r, i, n), e.level, n, o)));
  let s = e.heading;
  let c = e.heading.clone().negate();
  let l = ch();
  o(l, Q.stumps, 0, c);
  o(l, -Q.stumps, 0, s);
  let u = lh();
  o(u, r + Q.sightscreen.gap, 0, c);
  o(u, -r - Q.sightscreen.gap, 0, s);
  let d = uh();
  o(d, Q.scoreboard.u, -i - Q.scoreboard.out, e.across);
  let f = dh();
  o(f, Q.pavilion.u, -i - Q.pavilion.out, e.across);
  [l, u, d, f].forEach((e) => e.dispose());
  return {
    field: sh(e, n),
    props: mergeParts(a),
  };
}
function ph(e, t, n) {
  let r = t;
  let i = mulberry32(733);
  let a = e.heading;
  let o = e.length;
  let s = new Vector3().crossVectors(e.centre, a).normalize();
  let c = (t, n) =>
    e.centre
      .clone()
      .addScaledVector(a, t / r)
      .addScaledVector(s, n / r)
      .normalize();
  let l = (e, t, n) => c(e, t).multiplyScalar(r + n);
  let u = _s.deck;
  let d = [];
  let f = (e) =>
    e % 7 == 3 ? ["wood-dark", "light"] : e % 2 ? ["wood", "light"] : ["wood", "base"];
  let p = new BoxGeometry(1, 0.07, 0.07);
  for (let e of [-0.17, 0.17]) {
    for (let t = -0.15; t < o; t += 0.5) {
      let n = Math.min(o, t + 0.5);
      d.push(
        paint(
          p.clone(),
          ["wood-dark", "base"],
          Yy(l(t, e, u - 0.055), l(n, e, u - 0.055), c((t + n) / 2, e)),
        ),
      );
    }
  }
  p.dispose();
  let m = roundedBox(0.115, 0.035, _s.width, 0.012);
  for (let e = 0, t = -0.1; t <= o; e++, t += 0.135) {
    let n = jo(
      c(t, (i() - 0.5) * 0.03),
      u + (i() - 0.5) * 0.012,
      r,
      a.clone().addScaledVector(s, (i() - 0.5) * 0.06),
      new Vector3(1, 1, 0.94 + i() * 0.1),
    );
    d.push(Mo(paint(m.clone(), f(e)), n));
  }
  m.dispose();
  let h = (e, t, i, o) => {
    let s = c(e, t);
    let l = Math.min(n.heightAt(s), -0.05) - 0.15;
    let u = i - l;
    d.push(
      Mo(
        paint(new CylinderGeometry(o, o * 1.1, u, 6), ["wood-dark", "base"], {
          at: [0, u / 2, 0],
        }),
        jo(s, l, r, a),
      ),
    );
  };
  for (let e = 0.55; e < o - 0.2; e += 0.7) {
    for (let t of [-0.24, 0.24]) {
      h(e, t, u - 0.02, 0.04);
    }
    let t = new BoxGeometry(1, 0.05, 0.05);
    d.push(
      paint(t, ["wood-dark", "light"], Yy(l(e, -0.3, u - 0.11), l(e, 0.3, u - 0.11), c(e, 0))),
    );
  }
  for (let e of [-0.26, 0.26]) {
    let t = o - 0.06;
    h(t, e, u + 0.3, 0.05);
    d.push(
      Mo(
        paint(new CylinderGeometry(0.06, 0.06, 0.03, 6), ["brass", "base"], {
          at: [0, 0.015, 0],
        }),
        jo(c(t, e), u + 0.3, r, a),
      ),
    );
  }
  [
    [-0.25, 1.05, 0.62, 0.9],
    [0.15, 1.55, 0.42, 0.85],
    [-0.4, -1, 0.5, 0.8],
    [0.95, 0.85, 0.3, 0.7],
    [1.7, -0.78, 0.22, 0.75],
  ].forEach(([e, t, i, o], s) => {
    let l = c(e, t);
    let u = new Vector3(i, i * o, i * 0.9);
    d.push(
      Mo(
        bi("boulder", s, "beige"),
        jo(
          l,
          Math.max(n.heightAt(l), -0.35) - i * 0.08,
          r,
          a.clone().applyAxisAngle(l, s * 1.3),
          u,
        ),
      ),
    );
  });
  let g = n.toward.clone().addScaledVector(e.centre, -n.toward.dot(e.centre)).normalize();
  let _ = new Vector3().crossVectors(e.centre, g).normalize();
  for (let t = 0; t < 8; t++) {
    let a = 0.45 + t * 0.42;
    let o = (t % 2 ? 1 : -1) * 0.1 + (i() - 0.5) * 0.06;
    let s = e.centre
      .clone()
      .addScaledVector(g, a / r)
      .addScaledVector(_, o / r)
      .normalize();
    if (n.blocked(s) || n.heightAt(s) < 0.02) {
      break;
    }
    let c = 0.22 + i() * 0.08;
    let l = new Vector3(c, 0.24, c * (0.75 + i() * 0.2));
    d.push(
      Mo(
        bi("slab", t % 4, "beige"),
        jo(s, n.heightAt(s) - 0.035, r, g.clone().applyAxisAngle(s, i() - 0.5), l),
      ),
    );
  }
  return {
    body: mergeParts(d),
  };
}
function mh() {
  let e = Oo.radius;
  let t = $s.find((e) => e.spec.id === "pond");
  let n = $s.find((e) => e.spec.id === "jetty");
  let r = $s.find((e) => e.spec.id === "cricket");
  let i = n && Js.find((e) => e.stop.id === n.spec.stop)?.buildings[0];
  return {
    pond: t ? Bs(t, e, heightAt) : null,
    jetty:
      n && i
        ? ph(n, e, {
            heightAt: heightAt,
            toward: i.up,
            blocked: (e) => Ys.padWeight(e) > 0 || Ys.trackDistance(e) < 2.9,
          })
        : null,
    cricket: r ? fh(r, e) : null,
  };
}
export function Landmarks() {
  let e = useMemo(
    () => ({
      ...mh(),
      reed: tw(51),
    }),
    [],
  );
  useEffect(
    () => () => {
      [
        e.pond?.body,
        e.pond?.water,
        e.jetty?.body,
        e.cricket?.field,
        e.cricket?.props,
        e.reed,
      ].forEach((e) => e?.dispose());
    },
    [e],
  );
  let { pond, jetty, cricket, reed } = e;
  return (
    <Fragment>
      {pond && (
        <CullGroup geometries={[pond.body, pond.water]}>
          <mesh geometry={pond.body} material={RS} castShadow={true} receiveShadow={true} />
          <mesh geometry={pond.water} material={WS} receiveShadow={true} renderOrder={1} />
          <InstancedProps geometry={reed} material={HS} matrices={pond.reeds} />
        </CullGroup>
      )}
      {jetty && (
        <CullGroup geometries={[jetty.body]}>
          <mesh geometry={jetty.body} material={RS} castShadow={true} receiveShadow={true} />
        </CullGroup>
      )}
      {cricket && (
        <CullGroup geometries={[cricket.field, cricket.props]}>
          <mesh geometry={cricket.field} material={RS} receiveShadow={true} />
          <mesh geometry={cricket.props} material={RS} castShadow={true} receiveShadow={true} />
        </CullGroup>
      )}
    </Fragment>
  );
}
