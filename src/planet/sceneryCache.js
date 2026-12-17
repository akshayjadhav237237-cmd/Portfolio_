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
import { Ts, ws } from "./clouds.js";
import { di, li, ui } from "./planetMesh.js";
import { ji, ki } from "./rocks.js";
import { Js2, Ws, Zs, nc, qs2 } from "./swamp.js";
import { dc, gc, lc, sc, uc } from "./trackProps.js";
import { $o, Fo, Po, Vo, Xo, Zo, bs } from "./vegetation.js";
import { Js, ROUTE, heightAt, qs } from "./world.js";
import { _o, po } from "../scene/chunking.js";
import { Ka } from "../scene/visibility.js";
import { markLoaded, nextFrame } from "../state/loading.js";
import { Ky, mergeParts } from "../three/geometry.js";
import { Ma } from "../track/trackGeometry.js";
var _c = null;
export function vc() {
  if (_c) {
    return _c;
  }
  let e = Ka();
  let t = bs();
  let n = $o
    .filter((e) => (t[e]?.length ?? 0) > 0)
    .map((n) => ({
      kind: n,
      model: Zo(n),
      instances: _o(t[n], e),
    }));
  let r = Ws();
  let i = gc(ROUTE, qs, Js, heightAt);
  let [a, o, s] = [lc(), uc(), sc()];
  let c = mergeParts(i.map((e) => (e.deck ? o : a).clone().applyMatrix4(e.matrix)));
  let l = mergeParts(i.map((e) => s.clone().applyMatrix4(dc(e))));
  [a, o, s].forEach((e) => e.dispose());
  _c = {
    plants: n,
    swamp: {
      water: r ? po(r, e) : null,
      body: po(qs2(), e),
      reedModel: Xo(),
      reeds: _o(Js2(), e),
      ducks: Zs(),
      fireflies: nc(),
    },
    lanterns: {
      spots: i,
      body: po(c, e),
      glass: po(l, e),
    },
    sheep: {
      model: Po(),
      spots: Vo(),
    },
    duck: Fo(),
    cloud: ws(),
    island: Ts(),
  };
  return _c;
}
function yc(e) {
  let t;
  return () => (t ??= e());
}
export var bc = yc(() => po(ui(), Ka()));
export var xc = yc(() => po(di(), Ka()));
export var Sc = yc(() => po(ji(ki()), Ka()));
export var Cc = yc(() => {
  let e = Ma(ROUTE, qs, heightAt);
  return po(e, Ka(), 2, (t) => +!Ky(e, t).startsWith("wood"));
});
var wc = [
  ["ground", li],
  ["planet", bc],
  ["sea", xc],
  ["rocks", Sc],
  ["track", Cc],
  ["scenery", vc],
];
var Tc = null;
export function prepareScenery() {
  Tc ??= (async () => {
    for (let [e, t] of wc) {
      await nextFrame();
      t();
      markLoaded(e);
    }
  })();
  return Tc;
}
