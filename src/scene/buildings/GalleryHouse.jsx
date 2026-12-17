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
import { useEffect, useMemo, useRef } from "react";
import { BoxGeometry, Matrix4, MeshBasicMaterial, PlaneGeometry, Quaternion, Vector3 } from "three";
import { content } from "../../content/content.js";
import { coverCrop } from "../../content/galleryNav.js";
import { Nc, jc } from "./glow.js";
import { Fu, Iu, W } from "../canvasText.js";
import {
  composeMatrix,
  convexHull,
  mergeParts,
  paint,
  roundedBox,
  swatchColour,
  toFaceted,
} from "../../three/geometry.js";
import { tb } from "../../three/random.js";
import { _l } from "../../train/runtime.js";
var od = 0.08;
var sd = {
  half: 0.9,
  z0: -0.8,
  z1: 0.4,
  h: 0.95,
};
var cd = od + sd.h;
var G = {
  w: 0.44,
  h: 0.6,
  z: sd.z1 + 0.01,
};
var ld = [-1, 1].map((e) => [(e * G.w) / 2, od + G.h / 2, G.z]);
var ud = 0.36;
var dd = [
  {
    at: [-0.6, 0.64, sd.z1 + 0.035],
    normal: "front",
    cell: [0, 0],
  },
  {
    at: [0.6, 0.64, sd.z1 + 0.035],
    normal: "front",
    cell: [1, 0],
  },
  {
    at: [sd.half + 0.035, 0.64, -0.2],
    normal: "right",
    cell: [0, 1],
  },
  {
    at: [-sd.half - 0.035, 0.64, -0.2],
    normal: "left",
    cell: [1, 1],
  },
];
var fd = {
  front: 0,
  right: Math.PI / 2,
  left: -Math.PI / 2,
};
var pd = 3;
var md = {
  h: 0.28,
};
function hd() {
  let e = sd.z1 - sd.z0;
  let t = (sd.z0 + sd.z1) / 2;
  let n = ["stone", "light"];
  let r = [
    paint(
      roundedBox(sd.half * 2 + 0.3, od, e + 0.4, 0.02),
      (e, { normal }) => (normal.y > 0.7 ? ["stone", "light"] : ["stone", "base"]),
      {
        at: [0, od / 2, t + 0.08],
      },
    ),
    paint(
      new BoxGeometry(sd.half * 2, sd.h, e),
      (e, { centroid }) => ["cream", centroid.y < 0.18 ? "base" : "light"],
      {
        at: [0, od + sd.h / 2, t],
      },
    ),
    paint(new BoxGeometry(sd.half * 2 + 0.08, 0.06, e + 0.08), n, {
      at: [0, cd + 0.03, t],
    }),
    ...[-1, 1].map((e) =>
      paint(new BoxGeometry(0.07, G.h + 0.05, 0.06), n, {
        at: [(e * (G.w + 0.07)) / 2, od + (G.h + 0.05) / 2, G.z + 0.02],
      }),
    ),
    paint(new BoxGeometry(G.w + 0.36, 0.05, 0.26), n, {
      at: [0, od + G.h + 0.07, G.z + 0.12],
    }),
    paint(new BoxGeometry(G.w + 0.2, 0.05, 0.2), ["stone", "base"], {
      at: [0, 0.10500000000000001, G.z + 0.2],
    }),
    ...[-1, 1].map((e, t) =>
      paint(tb(91 + t, [0.12, 0.11, 0.12], 12), ["moss", "base"], {
        at: [e * 0.38, 0.18, G.z + 0.16],
      }),
    ),
  ];
  for (let e of dd) {
    let t = fd[e.normal];
    let n = 0.21;
    let i = (n, r) => [e.at[0] + Math.cos(t) * n, e.at[1] + r, e.at[2] - Math.sin(t) * n];
    for (let e of [-1, 1]) {
      r.push(
        paint(new BoxGeometry(0.48, 0.06, 0.05), ["brass", "base"], {
          at: i(0, e * n),
          rot: [0, t, 0],
        }),
      );
      r.push(
        paint(new BoxGeometry(0.06, ud, 0.05), ["brass", "base"], {
          at: i(e * n, 0),
          rot: [0, t, 0],
        }),
      );
    }
  }
  let i = [
    paint(new BoxGeometry(G.w, G.h, 0.02), ["lantern", "light"], {
      at: [0, od + G.h / 2, G.z - 0.04],
    }),
  ];
  i.push(
    paint(new BoxGeometry(0.08, 0.05, 0.08), ["lantern", "base"], {
      at: [0, od + G.h + 0.02, G.z + 0.16],
    }),
  );
  return {
    body: r,
    window: i,
  };
}
function gd() {
  let e = (sd.z1 - sd.z0) / pd;
  let t = sd.half - 0.02;
  let n = [];
  let r = [];
  for (let i = 0; i < pd; i++) {
    let a = sd.z0 + i * e;
    let o = a + e;
    let s = cd + 0.06;
    n.push(
      paint(
        convexHull([
          new Vector3(-t, s, a),
          new Vector3(t, s, a),
          new Vector3(-t, s, o),
          new Vector3(t, s, o),
          new Vector3(-t, s + md.h, o - 0.02),
          new Vector3(t, s + md.h, o - 0.02),
        ]),
        (e, { normal }) => (normal.y > 0.3 ? ["iron", "light"] : ["cream", "base"]),
      ),
    );
    r.push(
      paint(new BoxGeometry(t * 2 - 0.16, md.h * 0.62, 0.02), ["lantern", "light"], {
        at: [0, s + md.h * 0.45, o - 0.005],
      }),
    );
  }
  return {
    body: n,
    window: r,
  };
}
function _d() {
  let e = dd.map((e) => {
    let t = toFaceted(new PlaneGeometry(ud, ud));
    let n = t.getAttribute("uv");
    for (let t = 0; t < n.count; t++) {
      n.setXY(t, (e.cell[0] + n.getX(t)) / 2, (e.cell[1] + n.getY(t)) / 2);
    }
    return t.applyMatrix4(
      composeMatrix({
        at: e.at,
        rot: [0, fd[e.normal], 0],
      }),
    );
  });
  return mergeParts(e);
}
function vd() {
  let e = hd();
  let t = gd();
  let n = G.w / 2;
  return {
    body: mergeParts([...e.body, ...t.body]),
    window: mergeParts([...e.window, ...t.window]),
    canvases: _d(),
    leaves: [1, -1].map((e) =>
      mergeParts([
        paint(new BoxGeometry(n - 0.01, G.h - 0.02, 0.035), ["teal", "dark"], {
          at: [(e * n) / 2, 0, 0],
        }),
        paint(new BoxGeometry(n - 0.08, 0.2, 0.01), ["teal", "base"], {
          at: [(e * n) / 2, 0.12, 0.02],
        }),
        paint(new BoxGeometry(0.02, 0.08, 0.03), ["brass", "light"], {
          at: [e * (n - 0.05), -0.03, 0.03],
        }),
      ]),
    ),
    sweep: toFaceted(
      new PlaneGeometry(0.05, 1).applyMatrix4(
        composeMatrix({
          rot: [0, 0, -0.35],
        }),
      ),
    ),
    lamp: {
      at: [0, 0.55, G.z + 0.5],
      radius: 1.2,
    },
  };
}
var yd = {
  every: 6.5,
  across: 1.3,
};
function bd(e, t) {
  let n = (e + t * (yd.every / dd.length) * 0.6) % yd.every;
  if (n > yd.across) {
    return {
      x: 0,
      strength: 0,
    };
  }
  let r = n / yd.across;
  return {
    x: -0.42 + r * 0.84,
    strength: Math.sin(r * Math.PI),
  };
}
var xd = {
  size: 512,
};
var Sd = [
  {
    cell: [0, 0],
    paint: (e, t) => {
      let n = e.createLinearGradient(0, 0, 0, t);
      n.addColorStop(0, W("sky-plum", "light"));
      n.addColorStop(0.65, W("lantern", "light"));
      e.fillStyle = n;
      e.fillRect(0, 0, t, t);
      e.fillStyle = W("sunflower", "light");
      e.beginPath();
      e.arc(t * 0.62, t * 0.5, t * 0.13, 0, Math.PI * 2);
      e.fill();
      let r = (n, r, i) => {
        e.fillStyle = i;
        e.beginPath();
        e.moveTo(0, t);
        for (let i = 0; i <= t; i += t / 16) {
          e.lineTo(i, n + Math.sin((i / t) * Math.PI * 2.2 + n) * r);
        }
        e.lineTo(t, t);
        e.fill();
      };
      r(t * 0.62, t * 0.05, W("moss", "base"));
      r(t * 0.76, t * 0.04, W("leaf", "base"));
    },
  },
  {
    cell: [1, 0],
    paint: (e, t) => {
      e.fillStyle = W("cream", "light");
      e.fillRect(0, 0, t, t);
      e.fillStyle = W("teal", "light");
      e.fillRect(0, t * 0.6, t, t * 0.4);
      e.fillStyle = W("deep", "base");
      e.fillRect(0, t * 0.78, t, t * 0.22);
      e.fillStyle = W("roof", "base");
      e.beginPath();
      e.moveTo(t * 0.32, t * 0.6);
      e.lineTo(t * 0.7, t * 0.6);
      e.lineTo(t * 0.62, t * 0.68);
      e.lineTo(t * 0.38, t * 0.68);
      e.fill();
      e.fillStyle = W("snow", "light");
      e.beginPath();
      e.moveTo(t * 0.5, t * 0.22);
      e.lineTo(t * 0.5, t * 0.57);
      e.lineTo(t * 0.68, t * 0.57);
      e.fill();
      e.fillStyle = W("sunflower", "base");
      e.beginPath();
      e.arc(t * 0.2, t * 0.24, t * 0.07, 0, Math.PI * 2);
      e.fill();
    },
  },
  {
    cell: [0, 1],
    paint: (e, t) => {
      e.fillStyle = W("teal", "light");
      e.fillRect(0, 0, t, t);
      e.fillStyle = W("stone", "base");
      e.beginPath();
      e.moveTo(0, t * 0.85);
      e.lineTo(t * 0.45, t * 0.25);
      e.lineTo(t, t * 0.8);
      e.lineTo(t, t);
      e.lineTo(0, t);
      e.fill();
      e.fillStyle = W("snow", "light");
      e.beginPath();
      e.moveTo(t * 0.31, t * 0.44);
      e.lineTo(t * 0.45, t * 0.25);
      e.lineTo(t * 0.6, t * 0.45);
      e.lineTo(t * 0.5, t * 0.4);
      e.lineTo(t * 0.42, t * 0.47);
      e.fill();
      e.fillStyle = W("pine", "base");
      e.fillRect(0, t * 0.86, t, t * 0.14);
    },
  },
  {
    cell: [1, 1],
    paint: (e, t) => {
      e.fillStyle = W("sky-indigo", "light");
      e.fillRect(0, 0, t, t);
      e.strokeStyle = W("leaf", "base");
      e.lineWidth = t * 0.02;
      let n = [
        [0.36, 0.3, W("petal", "base")],
        [0.52, 0.22, W("sunflower", "base")],
        [0.66, 0.34, W("petal", "light")],
      ];
      for (let [r, i] of n) {
        e.beginPath();
        e.moveTo(t * 0.5, t * 0.66);
        e.lineTo(t * r, t * i);
        e.stroke();
      }
      for (let [r, i, a] of n) {
        e.fillStyle = a;
        e.beginPath();
        e.arc(t * r, t * i, t * 0.075, 0, Math.PI * 2);
        e.fill();
      }
      e.fillStyle = W("teal", "base");
      e.beginPath();
      e.moveTo(t * 0.4, t * 0.62);
      e.lineTo(t * 0.6, t * 0.62);
      e.lineTo(t * 0.56, t * 0.86);
      e.lineTo(t * 0.44, t * 0.86);
      e.fill();
      e.fillStyle = W("wood", "base");
      e.fillRect(0, t * 0.86, t, t * 0.14);
    },
  },
];
function Cd(e, t, n) {
  let r = xd.size / 2;
  let { sx, sy, sw, sh } = coverCrop(n.naturalWidth, n.naturalHeight, r, r);
  e.ctx.drawImage(n, sx, sy, sw, sh, t[0] * r, (1 - t[1]) * r, r, r);
}
function wd(e) {
  let { ctx } = e;
  let n = xd.size / 2;
  for (let { cell, paint: r } of Sd) {
    ctx.save();
    ctx.translate(cell[0] * n, (1 - cell[1]) * n);
    ctx.beginPath();
    ctx.rect(0, 0, n, n);
    ctx.clip();
    r(ctx, n);
    ctx.restore();
  }
}
var Td = 1.7;
var Ed = 1500;
var Dd = new Vector3(0, 1, 0);
var Od = (e) => e * e * (3 - e * 2);
export function GalleryHouse({ look, rt, animate }) {
  let rRef = useRef(null);
  let iRef = useRef(null);
  let aRef = useRef(null);
  let oRef = useRef(null);
  let c = useMemo(() => vd(), []);
  let l = useMemo(() => Fu(xd.size, xd.size), []);
  let u = useMemo(() => look.plain(l.texture, 0.25), [look, l]);
  let f = useMemo(
    () =>
      new MeshBasicMaterial({
        color: swatchColour("cream", "light"),
        transparent: true,
        opacity: 0.55,
        blending: 2,
        depthWrite: false,
        side: 2,
      }),
    [],
  );
  jc([c.body, c.window, c.canvases, ...c.leaves, c.sweep, l.texture, u, f]);
  Nc(rt, rRef, [c.lamp]);
  let pRef = useRef(new _l());
  let m = useMemo(
    () => ({
      m: new Matrix4(),
      q: new Quaternion(),
      p: new Vector3(),
      s: new Vector3(),
    }),
    [],
  );
  let h = useThree((e) => e.invalidate);
  useEffect(() => {
    wd(l);
    Iu(l);
    let e = true;
    let t = window.setTimeout(() => {
      content.gallery.slice(0, dd.length).forEach((t, n) => {
        let r = new Image();
        r.decoding = "async";
        r.onload = () => {
          if (e && r.naturalWidth !== 0) {
            Cd(l, dd[n].cell, r);
            Iu(l);
            h();
          }
        };
        r.src = t.thumb;
      });
    }, Ed);
    return () => {
      e = false;
      window.clearTimeout(t);
    };
  }, [l, h]);
  useFrame((e, r) => {
    let s =
      Od(pRef.current.step(Math.min(r, 0.1), rt.present && rt.pose.story, 0.7, 0.5, !animate)) * Td;
    iRef.current?.rotation.set(0, -s, 0);
    aRef.current?.rotation.set(0, s, 0);
    let c = oRef.current;
    if (!c) {
      return;
    }
    let { m: l, q, p, s: f } = m;
    let h = rt.pose.story && animate;
    dd.forEach((e, n) => {
      let r = h
        ? bd(rt.storyTime, n)
        : {
            x: 0,
            strength: 0,
          };
      let i = fd[e.normal];
      let a = r.x * ud;
      q.setFromAxisAngle(Dd, i);
      p.set(
        e.at[0] + Math.cos(i) * a + Math.sin(i) * 0.004,
        e.at[1],
        e.at[2] - Math.sin(i) * a + Math.cos(i) * 0.004,
      );
      c.setMatrixAt(
        n,
        l.compose(p, q, r.strength > 0.01 ? f.set(r.strength, ud * 0.92, 1) : f.setScalar(0)),
      );
    });
    c.instanceMatrix.needsUpdate = true;
  });
  return (
    <group ref={rRef}>
      <mesh geometry={c.body} material={look.body} castShadow={true} receiveShadow={true} />
      <mesh geometry={c.window} material={look.window} />
      <mesh geometry={c.canvases} material={u} />
      {c.leaves.map((t, n) => (
        <group ref={n ? aRef : iRef} position={ld[n]} key={n}>
          <mesh geometry={t} material={look.body} receiveShadow={true} />
        </group>
      ))}
      <instancedMesh
        ref={oRef}
        args={[c.sweep, f, dd.length]}
        frustumCulled={false}
        renderOrder={3}
      />
    </group>
  );
}
