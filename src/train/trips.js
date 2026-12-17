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
import { motion } from "../content/motion.js";
import { $t, j } from "./consist.js";
import { Ac, Nc, kc, sc } from "./physics.js";
import { Bc, Fc, Hc, Lc, Rc, Vc, zc } from "./tunnel.js";
export var TripController = class {
  sim;
  length;
  stops;
  arches = [
    {
      s: 0,
      facing: 1,
      scale: 0,
      serial: 0,
      sinkWhenClear: false,
    },
    {
      s: 0,
      facing: 1,
      scale: 0,
      serial: 0,
      sinkWhenClear: false,
    },
  ];
  screen = {
    fade: 0,
  };
  kind = null;
  dir = 1;
  cuts = 0;
  last = null;
  forceTunnel = false;
  tl = new Nc();
  elapsed = 0;
  stopS = 0;
  jumped = true;
  constructor(e, t, n) {
    this.sim = e;
    this.length = t;
    this.stops = n;
  }
  get beforeJump() {
    return this.kind === "tunnel" && !this.jumped;
  }
  go(e) {
    this.stopS = e;
    if (this.beforeJump) {
      return "tunnel";
    }
    let t = this.sim.motion;
    let n = j(t.s, e, this.length);
    let r = t.s + n;
    let i = this.length / this.stops;
    let o = this.forceTunnel && Math.abs(n) > i * 1.2 ? "tunnel" : Fc(n, this.length, this.stops);
    if (!this.tl.busy) {
      this.tl.clear();
    }
    this.sinkArches();
    this.dir = n < 0 ? -1 : 1;
    this.kind = o;
    this.elapsed = 0;
    this.last = {
      kind: o,
      distance: Math.abs(n),
      duration: null,
    };
    if (o === "ride") {
      this.sim.setTarget(r, {
        scale: kc(n, motion.trip.shortCap),
      });
    } else {
      this.startTunnel(r);
    }
    return o;
  }
  crawl(e) {
    this.stopS = e;
    let t = this.sim.motion;
    let n = Lc(t.s, e, 1, this.length);
    if (!this.tl.busy) {
      this.tl.clear();
    }
    this.sinkArches();
    this.dir = 1;
    this.kind = "ride";
    this.jumped = true;
    this.elapsed = 0;
    this.last = {
      kind: "loop",
      distance: n - t.s,
      duration: null,
    };
    this.sim.setTarget(n, {
      cruise: sc.cruise,
      scale: sc.scale,
    });
  }
  retarget(e) {
    if (this.kind === null) {
      return false;
    }
    if (this.beforeJump) {
      this.stopS = e;
      return true;
    }
    let t = this.sim.motion;
    let n = Lc(t.s, e, this.dir, this.length);
    let r = this.dir * (n - t.s);
    if (r > this.length / 2 || r < Ac(t.v, t.scale) + 0.05) {
      return false;
    } else {
      this.stopS = e;
      this.sim.setTarget(n, {
        scale: t.scale,
        cruise: t.cruise,
      });
      return true;
    }
  }
  jumpTo(e) {
    this.tl.clear();
    for (let e of this.arches) {
      e.scale = 0;
      e.sinkWhenClear = false;
    }
    this.screen.fade = 0;
    this.sim.jumpTo(e);
    this.kind = null;
    this.jumped = true;
    this.last = {
      kind: "jump",
      distance: 0,
      duration: 0,
    };
  }
  update(e) {
    let t = this.sim.step(e);
    this.elapsed += Math.min(e, 0.1);
    this.tl.advance(Math.min(e, 0.1));
    for (let e of this.arches) {
      if (e.sinkWhenClear && !this.inside(e)) {
        this.sink(e);
      }
    }
    if (t) {
      if (this.last) {
        this.last.duration = this.elapsed;
      }
      if (this.kind === "tunnel") {
        this.sinkArches();
      }
      this.kind = null;
      return true;
    } else {
      return false;
    }
  }
  startTunnel(e) {
    let t = motion.tunnel;
    let n = zc();
    let r = this.tl.now;
    let i = this.dir;
    this.jumped = false;
    this.sim.setTarget(e, {
      cruise: t.cruise,
    });
    let o = this.sim.predict(n.enter);
    let s = this.arches[0];
    this.tl.tl
      .call(() => this.place(s, Bc(o.s, i), -i), [], r + n.pop)
      .to(
        s,
        {
          scale: 1,
          duration: t.pop.duration,
          ease: t.pop.ease,
        },
        r + n.pop,
      )
      .to(
        this.screen,
        {
          fade: 1,
          duration: t.fadeOut.duration,
          ease: t.fadeOut.ease,
        },
        r + n.enter,
      )
      .call(() => this.jump(), [], r + n.jump)
      .to(
        this.screen,
        {
          fade: 0,
          duration: t.fadeIn.duration,
          ease: t.fadeIn.ease,
        },
        r + n.clear,
      );
  }
  jump() {
    let e = motion.tunnel;
    let t = this.sim.motion;
    let n = this.dir;
    let r = Lc(t.s, this.stopS, n, this.length);
    let i = Math.max(Math.abs(t.v), 1);
    let o = r - n * Rc(i, e.dark / 2 + e.fadeIn.duration, Ac(i, t.scale));
    this.sim.warp(o);
    this.sim.setTarget(r, {
      cruise: e.cruise,
    });
    let s = this.arches[1];
    this.place(s, Bc(o, n), n);
    s.scale = 1;
    this.jumped = true;
    this.cuts++;
  }
  place(e, t, n) {
    e.s = $t(t, this.length);
    e.facing = n;
    e.sinkWhenClear = false;
    e.serial++;
  }
  inside(e) {
    return Vc(this.sim.motion.s, e.s, e.facing, Hc.length, this.length);
  }
  sinkArches() {
    for (let e of this.arches) {
      if (!(e.scale <= 0)) {
        if (this.inside(e)) {
          e.sinkWhenClear = true;
        } else {
          this.sink(e);
        }
      }
    }
  }
  sink(e) {
    let t = motion.tunnel;
    e.sinkWhenClear = false;
    this.tl.tl.to(
      e,
      {
        scale: 0,
        duration: t.sink.duration,
        ease: t.sink.ease,
        overwrite: "auto",
      },
      this.tl.now,
    );
  }
};
