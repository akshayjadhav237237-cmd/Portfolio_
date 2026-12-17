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
import { BoxGeometry, ConeGeometry, CylinderGeometry, Matrix4, Quaternion, Vector3 } from "three";
import { mergeParts, paint } from "../three/geometry.js";
import { _a, ba, ga } from "../track/route.js";
import { Ca, Ea, Ta, xa } from "../track/trackGeometry.js";
export var ac = new Quaternion();
export var oc = {
  spacing: 5,
  lateral: 0.95,
  deckLateral: 0.74,
  stationMargin: 2.2,
  bentSnap: 0.8,
  height: 0.86,
  deckHeight: 0.62,
  pool: 1.7,
};
export function sc() {
  return paint(new BoxGeometry(0.09, 0.12, 0.09), ["lantern", "light"]);
}
function cc() {
  return mergeParts([
    paint(new CylinderGeometry(0.075, 0.06, 0.03, 4, 1), ["iron", "base"], {
      at: [0, -0.075, 0],
      rot: [0, Math.PI / 4, 0],
    }),
    paint(new ConeGeometry(0.1, 0.09, 4, 1), ["iron", "base"], {
      at: [0, 0.105, 0],
      rot: [0, Math.PI / 4, 0],
    }),
    paint(new BoxGeometry(0.03, 0.04, 0.03), ["brass", "base"], {
      at: [0, 0.17, 0],
    }),
  ]);
}
export function lc() {
  return mergeParts([
    paint(new BoxGeometry(0.13, 0.08, 0.13), ["stone", "base"], {
      at: [0, 0.02, 0],
    }),
    paint(new CylinderGeometry(0.028, 0.038, oc.height - 0.07, 5, 1, true), ["iron", "base"], {
      at: [0, (oc.height - 0.07) / 2, 0],
    }),
    cc().translate(0, oc.height, 0),
  ]);
}
export function uc() {
  let e = oc.deckLateral - xa.bent.topHalf + 0.04;
  return mergeParts([
    paint(new BoxGeometry(e, 0.05, 0.07), ["wood-dark", "light"], {
      at: [-e / 2 + 0.04, 0.025, 0],
    }),
    paint(new CylinderGeometry(0.028, 0.034, oc.deckHeight - 0.07, 5, 1, true), ["iron", "base"], {
      at: [0, (oc.deckHeight - 0.07) / 2 + 0.03, 0],
    }),
    cc().translate(0, oc.deckHeight, 0),
  ]);
}
export function dc(e) {
  return e.matrix
    .clone()
    .multiply(new Matrix4().makeTranslation(0, e.deck ? oc.deckHeight : oc.height, 0));
}
var fc = new Matrix4();
var pc = new Vector3();
var mc = new Vector3();
function hc(e, t, n, r, i) {
  let a = e.position.clone().addScaledVector(e.right, t * n);
  let o = a.clone().normalize();
  if (r === null) {
    a.addScaledVector(e.up, i);
  } else {
    a.copy(o).multiplyScalar(r);
  }
  pc.copy(e.right)
    .multiplyScalar(t)
    .addScaledVector(o, -e.right.dot(o) * t)
    .normalize();
  mc.crossVectors(pc, o);
  return fc.makeBasis(pc, o, mc).setPosition(a).clone();
}
export function gc(e, t, n, r) {
  let i = Ca(e, r);
  let a = Ta(e, i);
  let o = Math.max(1, Math.floor(e.length / oc.spacing));
  let s = e.length / o;
  let c = (t) =>
    n.some(
      (n) =>
        Math.abs(ga(e, t - n.s + e.length / 2) - e.length / 2) <
        n.platform.length / 2 + oc.stationMargin,
    );
  let l = (t, n) => {
    let r = Math.abs(ga(e, t - n));
    return Math.min(r, e.length - r);
  };
  let u = _a();
  let d = [];
  for (let n = 0; n < o; n++) {
    let o = n * s;
    let f = n % 2 ? 1 : -1;
    if (c(o)) {
      continue;
    }
    let p = Ea(e, i, o) >= xa.deckFrom;
    if (p) {
      let e = -1;
      let t = Infinity;
      for (let n of a) {
        let r = l(n, o);
        if (r < t) {
          [e, t] = [n, r];
        }
      }
      if (t > oc.bentSnap || c(e)) {
        continue;
      }
      o = e;
    }
    ba(e, t, o, u);
    let m;
    if (p) {
      m = hc(u, f, oc.deckLateral, null, 0);
    } else {
      let t = r(
        u.position
          .clone()
          .addScaledVector(u.right, f * oc.lateral)
          .normalize(),
      );
      if (t < 0.02 || Ea(e, i, o) > 0.04) {
        continue;
      }
      m = hc(u, f, oc.lateral, e.radius + t - 0.02, 0);
    }
    let h = new Vector3(0, p ? oc.deckHeight : oc.height, 0).applyMatrix4(m);
    d.push({
      s: o,
      side: f,
      deck: p,
      matrix: m,
      glass: h,
    });
  }
  return d;
}
