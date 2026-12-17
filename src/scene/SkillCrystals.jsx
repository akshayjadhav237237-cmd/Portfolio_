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
import { Color, Matrix4, MeshBasicMaterial, Quaternion, SphereGeometry, Vector3 } from "three";
import { content } from "../content/content.js";
import { isTodo, itemTitle } from "../content/helpers.js";
import { Mc, jc } from "./buildings/glow.js";
import { Af, Mf, Nf, Of, jf, kf } from "./cursor.js";
import { COARSE_POINTER } from "./Stage.jsx";
import { useJourney } from "../state/journey.js";
import { convexHull, mergeParts, paint } from "../three/geometry.js";
import { LS } from "../three/materials.js";
import { tb } from "../three/random.js";
import { createToonMaterial } from "../three/toonMaterial.js";
import { _l } from "../train/runtime.js";
function Pf(e) {
  let t = [];
  let n = new Vector3(0, 1, 0);
  e.forEach((e, r) => {
    let i = jf[r % jf.length];
    let a = e.skills.length;
    e.skills.forEach((e, o) => {
      let s = a > 1 ? (o * 2) / (a - 1) - 1 : 0;
      let c = a > 2 && o % 2 ? -Mf.stagger : Mf.stagger * 0.5;
      let l = i.at[0] + kf[0] * s * i.half + Af[0] * c;
      let u = i.at[1] + kf[1] * s * i.half + Af[1] * c;
      let d = Mf.lean * s;
      let f = new Vector3(kf[0] * Math.sin(d), Math.cos(d), kf[1] * Math.sin(d)).normalize();
      let p = new Quaternion()
        .setFromUnitVectors(n, f)
        .multiply(new Quaternion().setFromAxisAngle(n, (t.length + 1) * 1.9));
      let m = 1 + Mf.jitter * Math.sin(t.length * 2.39 + r * 1.3);
      t.push({
        skillId: e.id,
        bed: r,
        at: new Vector3(l, Nf, u),
        quaternion: p,
        size: m,
      });
    });
  });
  return t;
}
export function Ff() {
  return mergeParts(
    jf.map((e) => {
      let t = Math.atan2(kf[1], kf[0]);
      return paint(
        tb(e.seed, [e.half + 0.14, 0.1, 0.17]),
        (e, { normal }) => (normal.y > 0.55 ? ["snow", "base"] : ["stone", "base"]),
        {
          at: [e.at[0], 0.02, e.at[1]],
          rot: [0, -t, 0],
        },
      );
    }),
  );
}
function If(e, t) {
  let n = [new Vector3(0, e, 0)];
  for (let r = 0; r < 6; r++) {
    let i = (r / 6) * Math.PI * 2;
    n.push(new Vector3(Math.cos(i) * t, -0.06, Math.sin(i) * t));
    n.push(new Vector3(Math.cos(i) * t * 0.92, e * 0.68, Math.sin(i) * t * 0.92));
  }
  return convexHull(n);
}
function Lf(e) {
  let t = [0.5, 0, 0.25];
  return mergeParts([
    paint(If(Mf.height, Mf.radius), (t, { normal }) => [e, normal.y > 0.4 ? "light" : "base"]),
    paint(
      convexHull([
        new Vector3(0, Mf.height * 0.42, 0),
        new Vector3(0, -0.05, 0),
        ...[0, 1, 2, 3, 4, 5].map(
          (e) => new Vector3(Math.cos(e * 1.047) * 0.04, 0.05, Math.sin(e * 1.047) * 0.04),
        ),
      ]),
      [e, "base"],
      {
        at: [0.07, 0, 0],
        rot: t,
      },
    ),
  ]);
}
var Rf = {
  rest: 0.5,
  each: 0.32,
  open: 2.8,
  close: 1.2,
};
var zf = (e) => {
  let t = Math.min(1, Math.max(0, e));
  return t * t * (3 - t * 2);
};
function Bf(e, t, n) {
  return zf((e - (n > 1 ? (t / (n - 1)) * (1 - Rf.each) : 0)) / Rf.each);
}
var Vf = {
  emissive: 1.6,
  dim: 0.42,
  bright: 1,
  lit: 1.55,
  shimmer: 0.14,
  period: 3.4,
  grow: 0.16,
};
function Hf(e, t) {
  return Math.sin((e / Vf.period) * Math.PI * 2 - t * 0.7);
}
function Uf(e, t, n) {
  let r = (Vf.dim + (Vf.bright - Vf.dim) * e) * (1 + Vf.shimmer * t * e);
  return r + (Vf.lit - r) * n;
}
function Wf(e, t, n) {
  return e.size * (Rf.rest + (1 - Rf.rest) * t) * (1 + Vf.grow * n);
}
var { skills, ui } = content;
var qf = {
  anchor: 18,
  edge: 8,
};
function Jf(e) {
  for (let t of skills) {
    let n = t.skills.find((t) => t.id === e);
    if (!n) {
      continue;
    }
    let r = n.usedIn.filter((e) => !isTodo(e)).map(itemTitle);
    return {
      name: n.name,
      used: r.length ? `${ui.skills.usedIn}: ${r.join(", ")}` : "",
    };
  }
  return {
    name: "",
    used: "",
  };
}
var Yf = (e, t) =>
  Math.max(0, Math.min(e.right, t.right) - Math.max(e.left, t.left)) *
  Math.max(0, Math.min(e.bottom, t.bottom) - Math.max(e.top, t.top));
function Xf(e, t, n, r, i) {
  if (i.some((t) => e.x >= t.left && e.x <= t.right && e.y >= t.top && e.y <= t.bottom)) {
    return null;
  }
  let { anchor, edge } = qf;
  let s = (e) => Math.min(r.width - t / 2 - edge, Math.max(t / 2 + edge, e));
  let c = (e) => Math.min(r.height - n / 2 - edge, Math.max(n / 2 + edge, e));
  let l = [e.x, ...i.flatMap((e) => [e.left - edge - t / 2, e.right + edge + t / 2])].sort(
    (t, n) => Math.abs(t - e.x) - Math.abs(n - e.x),
  );
  let u = [];
  for (let t of [e.y - anchor - n / 2, e.y + anchor + n / 2]) {
    for (let e of l) {
      u.push({
        x: s(e),
        y: c(t),
      });
    }
  }
  for (let n of [e.x - anchor - t / 2, e.x + anchor + t / 2]) {
    u.push({
      x: s(n),
      y: c(e.y),
    });
  }
  let d = (e) => ({
    left: e.x - t / 2,
    top: e.y - n / 2,
    right: e.x + t / 2,
    bottom: e.y + n / 2,
  });
  let f = {
    left: e.x - 4,
    top: e.y - 4,
    right: e.x + 4,
    bottom: e.y + 4,
  };
  let p = (e) => {
    let t = d(e);
    return i.reduce((e, n) => e + Yf(t, n), 0) + Yf(t, f) * 100;
  };
  let m = u[0];
  let h = Infinity;
  for (let e of u) {
    let t = p(e);
    if (t === 0) {
      return e;
    }
    if (t < h) {
      [m, h] = [e, t];
    }
  }
  return m;
}
function Zf(e) {
  let t = e.getBoundingClientRect();
  return [...document.querySelectorAll("[data-hud-panel]")]
    .map((e) => e.getBoundingClientRect())
    .filter((e) => e.width > 0 && e.height > 0)
    .map((e) => ({
      left: e.left - t.left,
      top: e.top - t.top,
      right: e.right - t.left,
      bottom: e.bottom - t.top,
    }));
}
function Qf(e) {
  let t = $f(e);
  return {
    show: (e, n, r, i) => {
      let a = Jf(e);
      t.show(
        e,
        {
          title: a.name,
          detail: a.used,
        },
        n,
        r,
        i,
      );
    },
    hide: t.hide,
    remove: t.remove,
  };
}
export function $f(e) {
  let t = document.createElement("div");
  t.setAttribute("role", "status");
  t.setAttribute("aria-live", "polite");
  Object.assign(t.style, {
    position: "absolute",
    top: "0",
    left: "0",
    maxWidth: "240px",
    padding: "9px 14px 10px",
    borderRadius: "16px",
    background: "color-mix(in srgb, var(--sky-indigo) 78%, transparent)",
    color: "var(--cream-light)",
    boxShadow:
      "inset 0 0 0 1px color-mix(in srgb, var(--snow-light) 22%, transparent), 0 8px 20px rgb(var(--sky-indigo-dark-rgb) / 0.4)",
    backdropFilter: "blur(10px)",
    pointerEvents: "none",
    visibility: "hidden",
    zIndex: "25",
  });
  let n = document.createElement("div");
  Object.assign(n.style, {
    font: "600 15px/1.25 var(--font-title)",
  });
  let r = document.createElement("div");
  Object.assign(r.style, {
    marginTop: "3px",
    font: "500 12.5px/1.35 var(--font-ui)",
    color: "var(--ink-muted)",
  });
  t.append(n, r);
  e.appendChild(t);
  let i = "";
  let a = () => {
    if (t.style.visibility !== "hidden") {
      t.style.visibility = "hidden";
    }
  };
  return {
    show(o, s, c, l, u) {
      if (i !== o) {
        n.textContent = s.title;
        r.textContent = s.detail;
        r.style.display = s.detail ? "" : "none";
        i = o;
      }
      let d = Xf(
        {
          x: c,
          y: l,
        },
        t.offsetWidth,
        t.offsetHeight,
        u,
        Zf(e),
      );
      if (!d) {
        return a();
      }
      t.style.transform = `translate3d(${d.x.toFixed(1)}px, ${d.y.toFixed(1)}px, 0) translate(-50%, -50%)`;
      if (t.style.visibility !== "visible") {
        t.style.visibility = "visible";
      }
    },
    hide: a,
    remove() {
      t.remove();
    },
  };
}
var ep = COARSE_POINTER ? 0.26 : 0.17;
var tp = 0.25;
var np = new Vector3(0, 1, 0);
export function SkillCrystals({ rt, look, animate, pool }) {
  let a = useThree((e) => e.gl);
  let o = useMemo(() => Pf(content.skills), []);
  let c = useMemo(
    () =>
      jf
        .map((e, t) => ({
          geometry: Lf(e.colour),
          glow: e.glow,
          crystals: o.flatMap((e, n) => (e.bed === t ? [n] : [])),
        }))
        .filter((e) => e.crystals.length > 0),
    [o],
  );
  let l = useMemo(
    () =>
      createToonMaterial({
        palette: LS,
        emissive: Vf.emissive,
        wake: look.wake,
      }),
    [look],
  );
  let u = useMemo(() => new SphereGeometry(ep, 8, 6), []);
  let d = useMemo(
    () =>
      new MeshBasicMaterial({
        visible: false,
      }),
    [],
  );
  jc([...c.map((e) => e.geometry), l, u, d]);
  let f = useMemo(
    () =>
      o.map((e) => {
        let t = np.clone().applyQuaternion(e.quaternion);
        return {
          middle: e.at.clone().addScaledVector(t, Mf.height * e.size * 0.45),
          axis: t,
        };
      }),
    [o],
  );
  let pRef = useRef(null);
  let mRef = useRef([]);
  let hRef = useRef(new _l());
  let gRef = useRef({
    lit: new Float32Array(o.length),
    drawn: "",
    taps: false,
    hovered: false,
  });
  let [stateX, setStateX] = useState(false);
  let yRef = useRef(null);
  let b = useMemo(
    () => ({
      m: new Matrix4(),
      s: new Vector3(),
      c: new Color(),
      p: new Vector3(),
    }),
    [],
  );
  useEffect(
    () => () => {
      if (gRef.current.hovered) {
        Of(-1);
      }
    },
    [],
  );
  useLayoutEffect(() => {
    let e = a.domElement.parentElement;
    if (e) {
      yRef.current = Qf(e);
      return () => {
        yRef.current?.remove();
        yRef.current = null;
      };
    }
  }, [a]);
  useEffect(() => {
    let e = (e) => {
      if (e.key === "Escape" && useJourney.getState().skill !== null) {
        e.preventDefault();
        e.stopPropagation();
        useJourney.getState().showSkill(null);
      }
    };
    window.addEventListener("keydown", e, true);
    return () => window.removeEventListener("keydown", e, true);
  }, []);
  useFrame(({ camera, size }, a) => {
    let s = gRef.current;
    let l = Math.min(a, 0.1);
    let u = rt.present && rt.pose.story;
    if (u !== s.taps) {
      s.taps = u;
      setStateX(u);
    }
    let d = hRef.current.step(l, u, Rf.open, Rf.close, !animate);
    Mc(pool, 0.45 + d * 0.55);
    let _ = u ? useJourney.getState().skill : null;
    let ee = false;
    o.forEach((e, t) => {
      let r = +(e.skillId === _);
      let i = animate
        ? s.lit[t] + Math.sign(r - s.lit[t]) * Math.min(Math.abs(r - s.lit[t]), l / tp)
        : r;
      if (i !== s.lit[t]) {
        ee = true;
      }
      s.lit[t] = i;
    });
    let te = animate && rt.storyOn && d > 0;
    let ne = `${d.toFixed(4)}|${_}`;
    if (ne !== s.drawn || ee || te) {
      s.drawn = ne;
      let { m, s: n, c: r } = b;
      c.forEach((i, a) => {
        let c = mRef.current[a];
        if (c) {
          i.crystals.forEach((a, l) => {
            let u = o[a];
            let f = Bf(d, a, o.length);
            c.setMatrixAt(l, m.compose(u.at, u.quaternion, n.setScalar(Wf(u, f, s.lit[a]))));
            c.setColorAt(l, r.setScalar(i.glow * Uf(f, te ? Hf(rt.storyTime, a) : 0, s.lit[a])));
          });
          c.instanceMatrix.needsUpdate = true;
          if (c.instanceColor) {
            c.instanceColor.needsUpdate = true;
          }
        }
      });
    }
    let x = yRef.current;
    if (!x) {
      return;
    }
    let re = _ ? o.findIndex((e) => e.skillId === _) : -1;
    if (re < 0 || !pRef.current) {
      return x.hide();
    }
    let ie = o[re];
    let S = b.p
      .copy(ie.at)
      .addScaledVector(f[re].axis, Mf.height * Wf(ie, Bf(d, re, o.length), s.lit[re]))
      .applyMatrix4(pRef.current.matrixWorld)
      .project(camera);
    if (S.z >= 1 || Math.abs(S.x) > 1.05 || Math.abs(S.y) > 1.05) {
      return x.hide();
    }
    x.show(ie.skillId, ((S.x + 1) / 2) * size.width, ((1 - S.y) / 2) * size.height, size);
  });
  return (
    <group ref={pRef}>
      {c.map((e, t) => (
        <instancedMesh
          ref={(e) => {
            mRef.current[t] = e;
          }}
          args={[e.geometry, l, e.crystals.length]}
          frustumCulled={false}
          key={t}
        />
      ))}
      {stateX && (
        <group
          onClick={(e) => {
            if (e.delta > 6) {
              return;
            }
            e.stopPropagation();
            let t = e.object.userData.skillId;
            let { skill, showSkill } = useJourney.getState();
            showSkill(skill === t ? null : t);
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            if (!gRef.current.hovered) {
              Of(1);
            }
            gRef.current.hovered = true;
          }}
          onPointerOut={() => {
            if (gRef.current.hovered) {
              Of(-1);
            }
            gRef.current.hovered = false;
          }}
          onPointerMissed={() => {
            if (useJourney.getState().skill !== null) {
              useJourney.getState().showSkill(null);
            }
          }}
        >
          {o.map((e, t) => (
            <mesh
              position={f[t].middle}
              geometry={u}
              material={d}
              userData={{
                skillId: e.skillId,
                tapTarget: true,
              }}
              key={e.skillId}
            />
          ))}
        </group>
      )}
    </group>
  );
}
