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
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  BoxGeometry,
  Color,
  CylinderGeometry,
  LatheGeometry,
  Matrix4,
  MeshBasicMaterial,
  PlaneGeometry,
  Quaternion,
  SphereGeometry,
  Vector2,
  Vector3,
} from "three";
import { content } from "../content/content.js";
import { lanternSignature, mergeLanterns, useLanterns } from "../lanterns/lanterns.js";
import { Oo } from "../planet/config.js";
import { Ds, Ps, Ss, ys } from "../planet/landmarks.js";
import { $s, heightAt } from "../planet/world.js";
import { Mc, Nc, jc } from "./buildings/glow.js";
import { Fu, Iu, Lu, Pu, Ru, W } from "./canvasText.js";
import { ko } from "./Chunked.jsx";
import { Of } from "./cursor.js";
import { $f } from "./SkillCrystals.jsx";
import { COARSE_POINTER } from "./Stage.jsx";
import { Fm, Im } from "./Stations.jsx";
import { useJourney } from "../state/journey.js";
import { mergeParts, paint, roundedBox, swatchColour, toFaceted } from "../three/geometry.js";
import { Rb } from "../three/toonMaterial.js";
import { hb, mb } from "../three/wind.js";
import { hl, ul } from "../train/runtime.js";
var gh = {
  count: 30,
  ring: Ps.ring,
  lift: [0.34, 0.72],
  bob: 0.045,
  period: [3.2, 4.6],
};
var _h = {
  height: 0.2,
  radius: 0.075,
};
var vh = (e, t) => {
  let n = Math.sin(e * 127.1 + t * 311.7) * 43758.5453;
  return n - Math.floor(n);
};
var yh = Math.PI * (3 - Math.sqrt(5));
function bh(e, t, n) {
  let { count, ring, lift, period } = gh;
  return Array.from(
    {
      length: count,
    },
    (s, c) => {
      let l = ring * Math.sqrt((c + 0.5) / count);
      let u = c * yh + 0.6;
      let d = Ss(e, Math.cos(u) * l, Math.sin(u) * l, t);
      let f = n(d);
      let p = lift[0] + (lift[1] - lift[0]) * vh(c, 1);
      return {
        at: d.clone().multiplyScalar(t + f + p),
        up: d,
        ground: f,
        phase: vh(c, 2) * 10,
        period: period[0] + (period[1] - period[0]) * vh(c, 3),
        turn: vh(c, 4) * Math.PI,
      };
    },
  );
}
var xh = [
  ["lantern", "base"],
  ["sunflower", "light"],
  ["petal", "light"],
  ["lantern", "light"],
];
function Sh(e, t) {
  let n = 0;
  for (let t = 0; t < e.length; t++) {
    n = (n * 31 + e.charCodeAt(t)) >>> 0;
  }
  let [r, i] = xh[n % xh.length];
  return swatchColour(r, i, t);
}
function Ch(e) {
  return swatchColour("cream", "light", e);
}
function wh() {
  let { height, radius } = _h;
  let n = [
    [radius * 0.46, -height / 2],
    [radius * 0.86, -height * 0.3],
    [radius, 0],
    [radius * 0.86, height * 0.3],
    [radius * 0.46, height / 2],
  ].map(([e, t]) => new Vector2(e, t));
  return mergeParts([
    paint(new LatheGeometry(n, 6), ["cream", "light"]),
    paint(new CylinderGeometry(radius * 0.5, radius * 0.5, 0.022, 6), ["wood-dark", "base"], {
      at: [0, height / 2 + 0.006, 0],
    }),
    paint(new CylinderGeometry(radius * 0.5, radius * 0.42, 0.018, 6), ["wood-dark", "base"], {
      at: [0, -height / 2 - 0.004, 0],
    }),
  ]);
}
var Th = {
  width: 512,
  height: 224,
};
var Eh = (() => {
  let e = {
    w: 1.12,
    h: 0.5,
    d: 0.055,
    bottom: 0.3,
  };
  let t = 1.04;
  let n = {
    r: 0.038,
    x: 0.5,
    sink: 0.15,
    over: 0.05,
  };
  let r = e.bottom + e.h;
  let i = {
    length: 0.28,
    rise: 0.17,
    h: 0.034,
  };
  let a = r + n.over + i.rise - i.h / 2;
  let o = -n.x - i.length + 0.035;
  let s = 0.05;
  let c = 0.85;
  let l = a - i.h / 2 - s - (_h.height * c) / 2;
  return {
    board: e,
    face: {
      w: t,
      h: (t * Th.height) / Th.width,
    },
    post: n,
    top: r,
    arm: {
      ...i,
      y: a,
    },
    hook: {
      x: o,
      hang: s,
    },
    lantern: {
      at: [o, l, 0],
      scale: c,
    },
  };
})();
function Dh() {
  let { board, face, post, top, arm, hook } = Eh;
  let s = ["wood", "base"];
  let c = ["wood-dark", "base"];
  let l = (e, t) =>
    paint(new CylinderGeometry(post.r, post.r * 1.1, t + post.sink, 6), c, {
      at: [e, (t - post.sink) / 2, 0],
    });
  let u = mergeParts([
    l(post.x, top + post.over),
    l(-post.x, top + post.over + arm.rise),
    paint(roundedBox(board.w, board.h, board.d, 0.015), s, {
      at: [0, board.bottom + board.h / 2, 0],
    }),
    paint(new BoxGeometry(board.w + 0.08, 0.032, board.d + 0.04), c, {
      at: [0, top + 0.016, 0],
    }),
    paint(new BoxGeometry(arm.length + post.r, arm.h, arm.h), c, {
      at: [-post.x - arm.length / 2, arm.y, 0],
    }),
    paint(new BoxGeometry(0.012, hook.hang + 0.01, 0.012), ["iron", "dark"], {
      at: [hook.x, arm.y - arm.h / 2 - hook.hang / 2, 0],
    }),
  ]);
  let d = toFaceted(new PlaneGeometry(face.w, face.h));
  d.translate(0, board.bottom + board.h / 2, board.d / 2 + 0.003);
  let f = hook.x - _h.radius - 0.06;
  let p = post.x + 0.08;
  let m = arm.y + arm.h;
  return {
    body: u,
    face: d,
    hit: {
      centre: [(f + p) / 2, m / 2, 0],
      size: [p - f, m, 0.3],
    },
  };
}
var Oh = Math.PI / 180;
function kh(e, t, n) {
  let r = Ds(e, ys.u, ys.v, t);
  let i = r.clone().multiplyScalar(t + n(r));
  let a = ys.turn * Oh;
  let o = e.across.clone().multiplyScalar(Math.cos(a)).addScaledVector(e.heading, -Math.sin(a));
  o.addScaledVector(r, -o.dot(r)).normalize();
  let s = new Vector3().crossVectors(r, o);
  return {
    position: i,
    quaternion: new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(s, r, o)),
    up: r,
  };
}
function Ah(e, t = new Vector3()) {
  return t
    .set(...Eh.lantern.at)
    .applyQuaternion(e.quaternion)
    .add(e.position);
}
var jh = content.ui.lanterns.sign;
function Mh(e, t) {
  let { ctx } = e;
  let { width, height } = Th;
  ctx.fillStyle = W("cream", "light");
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = W("wood", "base");
  ctx.lineWidth = 6;
  ctx.strokeRect(9, 9, width - 18, height - 18);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = W("wood-dark", "base");
  Ru(ctx, jh.title, width / 2, height * 0.39, width - 56, 76, 700, Pu.title);
  ctx.fillStyle = W("roof", "base");
  Ru(ctx, t ? jh.tap : jh.click, width / 2, height * 0.72, width - 64, 44, 600, Pu.title);
}
var Nh = {
  rest: 0.35,
  hover: 0.55,
};
var Ph = new MeshBasicMaterial({
  visible: false,
});
var Fh = COARSE_POINTER ? 0.25 : 0;
function LanternSign({ sign, onHover }) {
  let n = ul("contact");
  let r = hl("contact");
  let i = useMemo(() => Dh(), []);
  let a = useMemo(() => Fu(Th.width, Th.height), []);
  let o = useMemo(() => n.plain(a.texture, Nh.rest), [n, a]);
  let s = useMemo(() => {
    let [e, t, n] = i.hit.size;
    return new BoxGeometry(e + Fh * 2, t + Fh * 2, n + Fh * 2);
  }, [i]);
  jc([i.body, i.face, s, a.texture, o]);
  let cRef = useRef(null);
  let lRef = useRef(false);
  let uRef = useRef(null);
  useEffect(() => {
    let e = () => {
      Mh(a, COARSE_POINTER);
      Iu(a);
    };
    e();
    Lu(e);
  }, [a]);
  useEffect(
    () =>
      useJourney.subscribe((e) => {
        if (e.destination !== null && e.destination !== "contact") {
          useLanterns.getState().stopAsking();
        }
      }),
    [],
  );
  useEffect(
    () => () => {
      if (lRef.current) {
        Of(-1);
      }
    },
    [],
  );
  useFrame(({ camera, gl }) => {
    let n = cRef.current;
    if (!n) {
      return;
    }
    let i = Fm(r.centre, r.up, camera.position);
    if (i !== uRef.current) {
      uRef.current = i;
      Im(n, i);
      gl.shadowMap.needsUpdate = true;
    }
  });
  let d = (e) => {
    if (lRef.current !== e) {
      lRef.current = e;
      Of(e ? 1 : -1);
      Rb(o, e ? Nh.hover : Nh.rest);
      onHover(e);
    }
  };
  return (
    <group ref={cRef} position={sign.position} quaternion={sign.quaternion}>
      <mesh geometry={i.body} material={n.body} castShadow={true} receiveShadow={true} />
      <mesh geometry={i.face} material={o} receiveShadow={true} />
      <mesh
        position={i.hit.centre}
        geometry={s}
        material={Ph}
        userData={{
          tapTarget: true,
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          d(true);
        }}
        onPointerOut={() => d(false)}
        onClick={(e) => {
          if (!(e.delta > 6)) {
            e.stopPropagation();
            useLanterns.getState().askToWrite();
            useJourney.getState().tapBuilding("contact");
          }
        }}
      />
    </group>
  );
}
var Lh = $s.find((e) => e.spec.id === "lanternHill");
var Rh = COARSE_POINTER ? 0.24 : 0.16;
var zh = 0.05;
var Bh = {
  mid: 0.5,
  swing: 0.22,
};
var Vh = {
  rest: 1,
  hover: 1.7,
};
function Hh(e) {
  if (typeof requestIdleCallback == "function") {
    let t = requestIdleCallback(e, {
      timeout: 4000,
    });
    return () => cancelIdleCallback(t);
  }
  let t = window.setTimeout(e, 1500);
  return () => window.clearTimeout(t);
}
export function LanternHill({ animate: e }) {
  if (Lh) {
    return <LanternHillScene animate={e} />;
  } else {
    return null;
  }
}
function LanternHillScene({ animate }) {
  let t = Lh;
  let n = useThree((e) => e.gl);
  let r = ul("contact");
  let i = hl("contact");
  let a = useMemo(() => bh(t, Oo.radius, heightAt), [t]);
  let o = useMemo(() => wh(), []);
  let c = useMemo(() => new SphereGeometry(Rh, 8, 6), []);
  let l = useMemo(
    () =>
      new MeshBasicMaterial({
        visible: false,
      }),
    [],
  );
  jc([o, c, l]);
  let u = useLanterns((e) => e.lit);
  let f = useLanterns((e) => e.mine);
  let p = useMemo(() => mergeLanterns(u, f), [u, f]);
  let mRef = useRef(null);
  let hRef = useRef(null);
  let g = useMemo(() => t.centre.clone().multiplyScalar(Oo.radius + t.level), [t]);
  let _ = useMemo(() => kh(t, Oo.radius, heightAt), [t]);
  let v = useMemo(() => Ah(_), [_]);
  ko(mRef, g, Math.max(Ps.ring, g.distanceTo(_.position) + Eh.top) + 0.6);
  let y = g.clone().addScaledVector(t.centre, 0.6);
  let b = Nc(i, mRef, [
    {
      at: [y.x, y.y, y.z],
      radius: 2.2,
    },
  ]);
  let [stateEe, setStateEe] = useState(false);
  let neRef = useRef({
    taps: false,
    hovered: -1,
    drawn: null,
    signHover: false,
    signDrawn: null,
  });
  let xRef = useRef(null);
  let re = useMemo(
    () => ({
      m: new Matrix4(),
      p: new Vector3(),
      push: new Vector3(),
      s: new Vector3(1, 1, 1),
      c: new Color(),
    }),
    [],
  );
  let ie = useMemo(
    () =>
      a.map((e) =>
        new Quaternion()
          .setFromUnitVectors(new Vector3(0, 1, 0), e.up)
          .multiply(new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), e.turn)),
      ),
    [a],
  );
  useEffect(() => Hh(() => void useLanterns.getState().load()), []);
  useLayoutEffect(() => {
    let e = n.domElement.parentElement;
    if (e) {
      xRef.current = $f(e);
      return () => {
        xRef.current?.remove();
        xRef.current = null;
      };
    }
  }, [n]);
  useEffect(
    () => () => {
      if (neRef.current.hovered >= 0) {
        Of(-1);
      }
    },
    [],
  );
  useEffect(() => {
    let e = (e) => {
      if (e.key === "Escape" && useLanterns.getState().reading !== null) {
        e.preventDefault();
        e.stopPropagation();
        useLanterns.getState().read(null);
      }
    };
    window.addEventListener("keydown", e, true);
    return () => window.removeEventListener("keydown", e, true);
  }, []);
  let ae = (e, t, n, r) => {
    let i = a[e];
    r.copy(i.at);
    if (n) {
      r.addScaledVector(i.up, gh.bob * Math.sin(((t + i.phase) / i.period) * Math.PI * 2));
      return r.addScaledVector(hb(i.at, mb(), re.push), zh);
    } else {
      return r;
    }
  };
  useFrame(({ camera, size, clock }) => {
    let o = neRef.current;
    let s = hRef.current;
    let c = i.present && i.pose.story;
    if (c !== o.taps) {
      o.taps = c;
      setStateEe(c);
      if (!c) {
        useLanterns.getState().read(null);
      }
    }
    let l = p.filter((e) => !e.waiting).length;
    Mc(b[0], l > 0 ? Math.min(1, 0.45 + l / 12) : p.length > 0 ? 0.3 : 0);
    if (!s) {
      return;
    }
    let u = animate && i.storyOn;
    let f = clock.elapsedTime;
    if (u || o.drawn !== p || o.signDrawn !== o.signHover) {
      o.drawn = u ? null : p;
      o.signDrawn = o.signHover;
      let { m: e, s: t, p: n, c: r } = re;
      p.forEach((i, a) => {
        e.compose(ae(a, f, u, n), ie[a], t);
        s.setMatrixAt(a, e);
        if (i.waiting) {
          let e = u
            ? Bh.mid + Bh.swing * (Math.sin(f * 6.3 + a) * 0.6 + Math.sin(f * 15.1 + a * 2) * 0.4)
            : Bh.mid;
          s.setColorAt(a, Ch(r).multiplyScalar(e));
        } else {
          s.setColorAt(a, Sh(i.id, r));
        }
      });
      n.copy(v);
      if (u) {
        n.addScaledVector(hb(v, mb(), re.push), zh / 2);
      }
      e.compose(n, _.quaternion, t.setScalar(Eh.lantern.scale));
      t.setScalar(1);
      s.setMatrixAt(p.length, e);
      s.setColorAt(
        p.length,
        swatchColour("lantern", "base", r).multiplyScalar(o.signHover ? Vh.hover : Vh.rest),
      );
      s.count = p.length + 1;
      s.instanceMatrix.needsUpdate = true;
      if (s.instanceColor) {
        s.instanceColor.needsUpdate = true;
      }
    }
    let m = xRef.current;
    if (!m) {
      return;
    }
    let g = useLanterns.getState().reading;
    let y = o.hovered >= 0 ? o.hovered : g ? p.findIndex((e) => e.id === g) : -1;
    let ee = c && y >= 0 ? p[y] : undefined;
    if (!ee) {
      return m.hide();
    }
    let S = ae(y, f, u, re.p)
      .addScaledVector(a[y].up, _h.height * 0.7)
      .project(camera);
    if (S.z >= 1 || Math.abs(S.x) > 1.05 || Math.abs(S.y) > 1.05) {
      return m.hide();
    }
    m.show(
      `${ee.id}|${ee.waiting}`,
      {
        title: ee.message,
        detail: lanternSignature(ee),
      },
      ((S.x + 1) / 2) * size.width,
      ((1 - S.y) / 2) * size.height,
      size,
    );
  });
  useLayoutEffect(() => {
    let e = hRef.current;
    if (e) {
      e.count = 0;
      e.setColorAt(0, re.c.setScalar(1));
    }
  }, [re]);
  let C = (e) => e.object.userData.lantern;
  return (
    <group ref={mRef}>
      <instancedMesh ref={hRef} args={[o, r.glow, gh.count + 1]} frustumCulled={false} />
      <LanternSign sign={_} onHover={(e) => (neRef.current.signHover = e)} />
      {stateEe && (
        <group
          onPointerOver={(e) => {
            e.stopPropagation();
            if (neRef.current.hovered < 0) {
              Of(1);
            }
            neRef.current.hovered = C(e);
          }}
          onPointerOut={(e) => {
            if (neRef.current.hovered === C(e)) {
              neRef.current.hovered = -1;
              Of(-1);
            }
          }}
          onClick={(e) => {
            if (e.delta > 6) {
              return;
            }
            e.stopPropagation();
            let t = p[C(e)]?.id ?? null;
            let { reading, read } = useLanterns.getState();
            read(reading === t ? null : t);
          }}
          onPointerMissed={() => {
            if (useLanterns.getState().reading !== null) {
              useLanterns.getState().read(null);
            }
          }}
        >
          {p.map((e, t) => (
            <mesh
              position={a[t].at}
              geometry={c}
              material={l}
              userData={{
                lantern: t,
                tapTarget: true,
              }}
              key={e.id}
            />
          ))}
        </group>
      )}
    </group>
  );
}
export var Gh = 19;
export var Kh = ["grass", "beachGrass", "flowers"];
