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
import { content } from "../content/content.js";
import { Io, Oo, ko } from "./config.js";
import { ls, terrainAt } from "./height.js";
import { Fs, Is, Ms, Ns, hs, js, xs } from "./landmarks.js";
import { Vs, Ws } from "./stations.js";
import { buildRoute, oa, ya } from "../track/route.js";
var Gs = ls();
export var ROUTE = buildRoute({
  controls: oa(),
  radius: Oo.radius,
  heightAt: (e) => terrainAt(e, Gs).elevation,
  level: Vs(content.stops),
});
export var qs = ya(ROUTE);
export var Js = Ws(ROUTE, qs, content);
export var Ys = Io(
  ROUTE,
  Js.map((e) => e.pad),
  Oo.radius,
);
var Xs = {
  height: 0,
  weight: 0,
};
function Zs(e, t) {
  terrainAt(e, t);
  Ys.apply(e, t.elevation, Xs);
  t.elevation = Xs.height;
  t.flat = Xs.weight;
  return t;
}
var Qs = ls();
export var $s = Ns(hs, Js, {
  heightAt: (e) => Zs(e, Qs).elevation,
  radius: Oo.radius,
});
var ec = $s
  .filter((e) => Ms(e) > 0)
  .map((e) => ({
    l: e,
    reach: Math.cos((Ms(e) + 0.2) / Oo.radius),
  }));
export function tc(e, t = ls()) {
  terrainAt(e, t);
  let n = 0;
  for (let { l, reach } of ec) {
    if (e.dot(l.centre) < reach) {
      continue;
    }
    let a = js(l, xs(l, e, Oo.radius), t.elevation);
    if (!(a.weight <= 0)) {
      t.elevation = a.height;
      t.cliff = 0;
      if (!a.rough) {
        n = Math.max(n, a.weight);
      }
    }
  }
  Ys.apply(e, t.elevation, Xs);
  t.elevation = Xs.height;
  t.flat = Math.max(Xs.weight, n);
  return t;
}
var nc = ls();
export function heightAt(e) {
  return tc(e, nc).elevation;
}
export function ic(e) {
  return Ys.trackDistance(e) < ko.outer + 0.3 || Ys.padWeight(e) > 0 || Is($s, e, Oo.radius) > 0;
}
export function ac(e) {
  return $s
    .filter((t) => t.spec.stop === e)
    .map((e) => Fs(e, Oo.radius))
    .filter((e) => e !== null);
}
