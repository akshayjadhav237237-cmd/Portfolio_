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
import { OrbitControls } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useLayoutEffect, useMemo } from "react";
import { content } from "../content/content.js";
import { Oo } from "../planet/config.js";
import { $s, Js, heightAt } from "../planet/world.js";
import { parseHash } from "../routing/hash.js";
import { Qi, Zi } from "../state/debug.js";
import { useJourney } from "../state/journey.js";
import { jumpToStop } from "../train/runtime.js";
export function DebugView({ view }) {
  let t = useThree((e) => e.camera);
  let n = useMemo(() => {
    let [n, r = "0", i = "35", a = "23"] = view.split(":");
    let o = Js.find((e) => e.stop.id === n);
    let s = $s.find((e) => e.spec.id === n);
    if (!o && !s) {
      return null;
    }
    let c;
    let l;
    let u;
    if (o) {
      c = o.frame.up.clone();
      l = o.frame.right.clone().multiplyScalar(-o.side);
      u = o.buildings[0].position.clone();
    } else {
      c = s.centre.clone();
      l = s.east.clone();
      u = c.clone().multiplyScalar(Oo.radius + heightAt(c));
    }
    let d = (Number(r) * Math.PI) / 180;
    let f = (Number(i) * Math.PI) / 180;
    let p = l
      .applyAxisAngle(c, d)
      .multiplyScalar(Math.cos(f))
      .addScaledVector(c, Math.sin(f))
      .normalize();
    t.up.copy(c);
    return {
      target: u,
      position: u.clone().addScaledVector(p, Number(a)),
    };
  }, [view, t]);
  useLayoutEffect(() => {
    if (n) {
      t.position.copy(n.position);
      t.lookAt(n.target);
      return () => {
        t.up.set(0, 1, 0);
      };
    }
  }, [n, t]);
  if (n) {
    return (
      <OrbitControls
        makeDefault={true}
        target={n.target}
        enableDamping={true}
        minDistance={3}
        maxDistance={Oo.radius * 4}
        key={view}
      />
    );
  } else {
    return null;
  }
}
var x_ = content.stops.map((e) => e.id);
var S_ = ["distance", "height", "yawDeg"];
export function C_(e) {
  if (!e) {
    return null;
  }
  let [t = "", ...n] = e.split(":");
  if (!x_.includes(t)) {
    return null;
  }
  let r = {};
  n.forEach((e, t) => {
    let n = Number(e);
    let i = S_[t];
    if (i && e !== "" && Number.isFinite(n)) {
      r[i] = n;
    }
  });
  return {
    stop: t,
    override: r,
  };
}
var w_ = "";
export function T_(e = window.location.hash) {
  let t = parseHash(e);
  Zi.dockPreview = t.dock === true;
  Qi.all = t.awake === true;
  let n = C_(t.frame);
  let r = n ? `${t.frame}${t.cab ? "&cab" : ""}` : "";
  if (r !== w_) {
    w_ = r;
    if (n) {
      if (Object.keys(n.override).length) {
        Zi.overrides[n.stop] = n.override;
        Zi.version++;
      }
      jumpToStop(n.stop, t.cab === true);
      useJourney.setState({
        cab: t.cab === true,
        loop: null,
      });
    }
  }
}
