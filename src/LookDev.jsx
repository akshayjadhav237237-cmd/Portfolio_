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
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { Fragment } from "react/jsx-runtime";
import {
  BoxGeometry,
  Color,
  ConeGeometry,
  CylinderGeometry,
  LatheGeometry,
  Matrix4,
  Quaternion,
  ShaderMaterial,
  Vector2,
  Vector3,
  Vector4,
} from "three";
import { useShallow } from "zustand/react/shallow";
import { $C, KC, QC, SC, TC, XC, ZC, ew, lC, nw, qC, rw, uC, xC } from "./models/props.js";
import { Stage } from "./scene/Stage.jsx";
import { useLighting } from "./state/lighting.js";
import { Yy, composeMatrix, convexHull, mergeParts, paint, roundedBox } from "./three/geometry.js";
import { addGlowPoint } from "./three/glowPoints.js";
import { BS, RS, zS } from "./three/materials.js";
import { hash3, mulberry32 } from "./three/random.js";
import { wb } from "./three/toonMaterial.js";
function ShadowDisc({ position: e, radius }) {
  let nRef = useRef(null);
  useLayoutEffect(() => {
    let e = nRef.current;
    if (!e) {
      return;
    }
    e.updateWorldMatrix(true, false);
    let r = e.getWorldPosition(new Vector3());
    return addGlowPoint(new Vector4(r.x, r.y, r.z, radius));
  }, [e, radius]);
  return <group ref={nRef} position={e} />;
}
function LookDevSky({ sunDir }) {
  let { skyTop, skyBottom, skyHorizon, sunColor } = useLighting(
    useShallow((e) => ({
      skyTop: e.skyTop,
      skyBottom: e.skyBottom,
      skyHorizon: e.skyHorizon,
      sunColor: e.sunColor,
    })),
  );
  let s = useMemo(
    () =>
      new ShaderMaterial({
        side: 1,
        depthWrite: false,
        uniforms: {
          uTop: {
            value: new Color(),
          },
          uBottom: {
            value: new Color(),
          },
          uHorizon: {
            value: new Color(),
          },
          uSun: {
            value: new Color(),
          },
          uSunDir: {
            value: new Vector3(),
          },
        },
        vertexShader: `
          varying vec3 vDir;
          void main() {
            vDir = normalize( position );
            gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
          }`,
        fragmentShader: `
          uniform vec3 uTop, uBottom, uHorizon, uSun, uSunDir;
          varying vec3 vDir;
          void main() {
            vec3 d = normalize( vDir );
            float h = d.y;
            vec3 col = mix( uBottom, uTop, smoothstep( -0.1, 0.75, h ) );
            col = mix( col, uHorizon, exp( -abs( h - 0.02 ) * 9.0 ) * 0.55 );
            float sun = pow( max( dot( d, normalize( uSunDir ) ), 0.0 ), 5.0 );
            col += uSun * sun * 0.28;
            gl_FragColor = vec4( col, 1.0 );
            #include <colorspace_fragment>
          }`,
      }),
    [],
  );
  s.uniforms.uTop.value.set(skyTop);
  s.uniforms.uBottom.value.set(skyBottom);
  s.uniforms.uHorizon.value.set(skyHorizon);
  s.uniforms.uSun.value.set(sunColor);
  s.uniforms.uSunDir.value.copy(sunDir);
  return (
    <mesh material={s} frustumCulled={false} renderOrder={-1}>
      <sphereGeometry args={[150, 24, 16]} />
    </mesh>
  );
}
var j = 8.6;
function M(e, t) {
  return Math.sqrt(Math.max(900 - e * e - t * t, 0)) - 30;
}
function N(e, t, n = 0) {
  let r = new Vector3(e, M(e, t), t);
  let i = new Vector3(e, r.y + 30, t).normalize();
  let a = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), i);
  let o = new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), n);
  return {
    position: r,
    quaternion: a.multiply(o),
  };
}
var P = 32;
var F = 9;
function ye() {
  let e = M(j, 0);
  let t = j;
  let n = [
    [0, e - 5.2],
    [1.4, e - 4.7],
    [3.2, e - 3.7],
    [5, e - 2.8],
    [6.6, e - 2],
    [7.6, e - 1.35],
    [8.25, e - 0.75],
    [8.55, e - 0.32],
    [8.719999999999999, e - 0.12],
  ].map(([e, t]) => new Vector2(e, t));
  let r = n.length;
  for (let e = F; e >= 0; e--) {
    let r = (t * e) / F;
    n.push(new Vector2(r, M(r, 0)));
  }
  return {
    points: n,
    rimIndex: r,
  };
}
function be() {
  let { points } = ye();
  let t = M(j, 0);
  let r = new LatheGeometry(points, P);
  let i = r.getAttribute("position");
  let a = new Vector3();
  for (let e = 0; e < i.count; e++) {
    a.set(+i.getX(e).toFixed(4), +i.getY(e).toFixed(4), +i.getZ(e).toFixed(4));
    let n = Math.hypot(a.x, a.z);
    let r = hash3(a.x, a.y, a.z);
    let o = hash3(a.z, a.x, a.y);
    let s = a.y > t + 0.001;
    if (s && n > 0.5 && n < 8.4) {
      let e = Math.min(0.55, ((Math.PI * 2 * n) / P) * 0.7);
      a.x += (r - 0.5) * e;
      a.z += (o - 0.5) * e;
      a.y = M(a.x, a.z) + (hash3(a.y, a.z, a.x) - 0.5) * 0.08;
    } else if (!s && n > 0.3 && a.y < t - 0.2) {
      let e = 1 + (r - 0.5) * 0.16;
      a.x *= e;
      a.z *= e;
      a.y += (o - 0.5) * 0.25;
    }
    i.setXYZ(e, a.x, a.y, a.z);
  }
  return paint(r, (e, { normal, centroid }) => {
    let i = hash3(e, 3.1, 7.7);
    if (normal.y > 0.55 && centroid.y > t - 0.05) {
      if (i < 0.18) {
        return ["meadow", "light"];
      } else if (i > 0.86) {
        return ["moss", "base"];
      } else {
        return ["meadow", "base"];
      }
    } else if (centroid.y > t - 0.4) {
      if (i < 0.5) {
        return ["moss", "base"];
      } else {
        return ["moss", "dark"];
      }
    } else if (centroid.y > t - 1.6) {
      if (i < 0.25) {
        return ["soil", "light"];
      } else if (i > 0.8) {
        return ["soil", "dark"];
      } else {
        return ["soil", "base"];
      }
    } else if (centroid.y > t - 2.4) {
      if (i < 0.4) {
        return ["soil", "dark"];
      } else {
        return ["stone", "dark"];
      }
    } else if (i < 0.3) {
      return ["stone", "base"];
    } else {
      return ["stone", "dark"];
    }
  });
}
var I = {
  x0: -5.4,
  x1: 5.4,
  z: 2.6,
  gauge: 0.78,
  sleeperGap: 0.5,
  segments: 12,
};
var xe = 0.1;
var Se = 0.07;
var Ce = 0.08;
var L = 0.25;
function R(e, t, n) {
  let { position, quaternion } = N(e, t);
  return position.add(new Vector3(0, n, 0).applyQuaternion(quaternion));
}
function z(e, t) {
  return new Vector3(0, 1, 0).applyQuaternion(N(e, t).quaternion);
}
function we() {
  let e = [];
  let t = I.x0 - 0.35;
  let n = (I.x1 + 0.35 - t) / I.segments;
  for (let r = 0; r < I.segments; r++) {
    let i = [];
    for (let e of [t + r * n, t + (r + 1) * n]) {
      for (let t of [-1, 1]) {
        i.push(R(e, I.z + t * 0.8, -0.06));
        i.push(R(e, I.z + t * 0.62, xe));
      }
    }
    e.push(
      paint(convexHull(i), (e, { normal }) =>
        normal.y > 0.8 ? ["sand", hash3(r, e, 3) < 0.5 ? "dark" : "base"] : ["stone", "base"],
      ),
    );
  }
  return mergeParts(e);
}
function Te() {
  let e = [];
  let t = (I.x1 - I.x0) / I.segments;
  let n = 0.21000000000000002;
  for (let r = 0; r < I.segments; r++) {
    let i = I.x0 + r * t - 0.01;
    let a = i + t + 0.02;
    for (let t of [-1, 1]) {
      let r = I.z + (t * I.gauge) / 2;
      let o = Yy(R(i, r, n), R(a, r, n), z((i + a) / 2, r));
      e.push(
        paint(
          new BoxGeometry(1, Ce, 0.07),
          (e, { normal }) => (normal.y > 0.7 ? ["stone", "light"] : ["iron", "base"]),
          o,
        ),
      );
    }
  }
  return mergeParts(e);
}
function Ee() {
  return paint(roundedBox(0.22, Se, 1.2, 0.02), (e, { normal }) =>
    normal.y > 0.7 ? ["wood-dark", "light"] : ["wood-dark", "base"],
  );
}
function De() {
  let e = mulberry32(9);
  let t = Math.floor((I.x1 - I.x0) / I.sleeperGap) + 1;
  return Array.from(
    {
      length: t,
    },
    (t, n) => {
      let { position, quaternion } = N(I.x0 + n * I.sleeperGap, I.z, (e() - 0.5) * 0.1);
      position.add(new Vector3(0, 0.135, 0).applyQuaternion(quaternion));
      return new Matrix4().compose(position, quaternion, new Vector3(1, 1, 1));
    },
  );
}
function Oe() {
  return {
    body: mergeParts([
      paint(roundedBox(0.34, 0.24, 1.3, 0.04), ["wood-dark", "base"], {
        at: [0, 0.2, 0],
      }),
      ...[-1, 1].map((e) =>
        paint(new BoxGeometry(0.1, 0.62, 0.1), ["wood", "base"], {
          at: [-0.12, 0.5, e * 0.36],
          rot: [0, 0, -0.45],
        }),
      ),
      ...[-1, 1].map((e) =>
        paint(new BoxGeometry(0.12, 0.55, 0.12), ["wood-dark", "base"], {
          at: [0.08, 0.48, e * 0.36],
        }),
      ),
      paint(roundedBox(0.16, 0.24, 1.15, 0.03), ["roof", "base"], {
        at: [0.16, 0.66, 0],
      }),
      ...[-0.32, 0, 0.32].map((e) =>
        paint(new BoxGeometry(0.02, 0.24, 0.16), ["cream", "base"], {
          at: [0.245, 0.66, e],
        }),
      ),
      ...[-1, 1].map((e) =>
        paint(new CylinderGeometry(0.07, 0.07, 0.14, 8), ["iron", "base"], {
          at: [0.3, 0.66, e * 0.36],
          rot: [0, 0, Math.PI / 2],
        }),
      ),
    ]),
  };
}
function ke(e, t, n) {
  return (
    Math.hypot(e, t) > 8.1 ||
    (Math.abs(t - I.z) < 0.95 && e > I.x0 - 0.8 && e < I.x1 + 0.6) ||
    n.some((n) => Math.hypot(e - n.x, t - n.z) < n.r)
  );
}
function B({ count, seed, keepouts, scale, near }) {
  let a = mulberry32(seed);
  let o = [];
  let s = 0;
  while (o.length < count && s++ < count * 40) {
    let e;
    let t;
    if (near && near.length) {
      let n = near[Math.floor(a() * near.length)];
      let r = a() * Math.PI * 2;
      let o = Math.sqrt(a()) * n.r;
      e = n.x + Math.cos(r) * o;
      t = n.z + Math.sin(r) * o;
    } else {
      let n = a() * Math.PI * 2;
      let r = Math.sqrt(a()) * j;
      e = Math.cos(n) * r;
      t = Math.sin(n) * r;
    }
    if (ke(e, t, keepouts)) {
      continue;
    }
    let { position, quaternion } = N(e, t, a() * Math.PI * 2);
    let l = scale[0] + a() * (scale[1] - scale[0]);
    o.push(new Matrix4().compose(position, quaternion, new Vector3(l, l, l)));
  }
  return o;
}
function Ae() {
  let e = KC(1);
  return {
    body: mergeParts([e.body, e.door, e.flowers]),
    window: mergeParts([e.window, e.glow]),
  };
}
var je = qC(1).slice(0, 2);
function Me(e, t, n, r = 7) {
  let i = mulberry32(r);
  let a = [];
  for (let r = 0; r < n; r++) {
    let o = r / (n - 1);
    let { position, quaternion } = N(
      e[0] + (t[0] - e[0]) * o + (i() - 0.5) * 0.25,
      e[1] + (t[1] - e[1]) * o + (i() - 0.5) * 0.25,
      i() * Math.PI,
    );
    let l = composeMatrix({}).compose(
      position.add(new Vector3(0, 0.02, 0)),
      quaternion,
      new Vector3(1, 1, 1),
    );
    a.push(
      paint(
        roundedBox(0.42 + i() * 0.16, 0.08, 0.34 + i() * 0.12, 0.03),
        [i() < 0.5 ? "stone" : "sand", "light"],
        l,
      ),
    );
  }
  return mergeParts(a);
}
function Ne(e) {
  let t = [];
  let n = e.map(([e, t]) => N(e, t));
  n.forEach(({ position, quaternion }) => {
    let r = (t) =>
      composeMatrix({}).compose(
        position.clone().add(new Vector3(...t).applyQuaternion(quaternion)),
        quaternion,
        new Vector3(1, 1, 1),
      );
    t.push(paint(roundedBox(0.1, 0.62, 0.1, 0.02), ["wood", "base"], r([0, 0.31, 0])));
    t.push(paint(new ConeGeometry(0.075, 0.12, 4), ["wood", "light"], r([0, 0.68, 0])));
  });
  for (let e = 0; e < n.length - 1; e++) {
    let r = n[e];
    let i = n[e + 1];
    let a = new Vector3(0, 1, 0).applyQuaternion(r.quaternion);
    for (let e of [0.24, 0.48]) {
      let n = r.position.clone().addScaledVector(a, e);
      let o = i.position.clone().addScaledVector(a, e);
      t.push(
        paint(new BoxGeometry(1, 0.07, 0.04), ["wood", e > 0.3 ? "light" : "base"], Yy(n, o, a)),
      );
    }
  }
  return mergeParts(t);
}
var V = {
  x: -0.6,
  z: -1.5,
  yaw: 0.3,
};
var H = {
  x: 1.5,
  z: 1,
  yaw: -1.2,
};
var U = {
  x: -3.7,
  z: -2.8,
};
var W = [
  {
    x: 3,
    z: -3.4,
    h: 1,
    seed: 2,
  },
  {
    x: 4.3,
    z: -2.2,
    h: 0.72,
    seed: 6,
  },
  {
    x: -5.5,
    z: -2.6,
    h: 0.85,
    seed: 8,
  },
];
var G = [
  {
    x: -2.4,
    z: -0.1,
    seed: 3,
  },
  {
    x: 1.5,
    z: -2.9,
    seed: 12,
  },
];
var K = {
  x: 3.9,
  z: 0.4,
  yaw: 0.6,
};
var q = {
  from: [-0.55, 0.15],
  to: [0.55, 1.65],
};
var J = [
  [-5.4, -1.2],
  [-4.9, -0.2],
  [-4.2, 0.6],
  [-3.3, 1.2],
];
var Y = {
  engine: 1.9,
  wagonA: -0.4,
  wagonB: -2.35,
};
var Pe = [0, 0.8, 0];
var X = [
  {
    x: V.x,
    z: V.z,
    r: 2,
  },
  {
    x: H.x,
    z: H.z,
    r: 0.45,
  },
  {
    x: U.x,
    z: U.z,
    r: 0.6,
  },
  {
    x: K.x,
    z: K.z,
    r: 1.3,
  },
  ...W.map((e) => ({
    x: e.x,
    z: e.z,
    r: 0.55,
  })),
  ...G.map((e) => ({
    x: e.x,
    z: e.z,
    r: 0.6,
  })),
  ...[0, 0.5, 1].map((e) => ({
    x: q.from[0] + (q.to[0] - q.from[0]) * e,
    z: q.from[1] + (q.to[1] - q.from[1]) * e,
    r: 0.45,
  })),
  ...J.map(([e, t]) => ({
    x: e,
    z: t,
    r: 0.25,
  })),
];
var Z = [
  {
    x: -1.9,
    z: 0.1,
    r: 0.9,
  },
  {
    x: -4.3,
    z: 0.2,
    r: 0.9,
  },
  {
    x: 1.2,
    z: 0.4,
    r: 0.8,
  },
  {
    x: 0.9,
    z: -0.6,
    r: 0.7,
  },
];
function Placed(e) {
  let { x, z: n, yaw = 0, lift = 0, built, children } = e;
  let { position: u, quaternion: d } = useMemo(() => {
    let e = N(x, n, yaw);
    e.position.add(new Vector3(0, lift, 0).applyQuaternion(e.quaternion));
    return e;
  }, [x, n, yaw, lift]);
  return (
    <group position={u} quaternion={d}>
      <mesh geometry={built.body} material={RS} castShadow={true} receiveShadow={true} />
      {built.glow && <mesh geometry={built.glow} material={zS} />}
      {built.window && <mesh geometry={built.window} material={BS} />}
      {children}
    </group>
  );
}
function Instances({ geometry, matrices, castShadow: n = false }) {
  let rRef = useRef(null);
  useLayoutEffect(() => {
    let e = rRef.current;
    if (e) {
      matrices.forEach((t, n) => e.setMatrixAt(n, t));
      e.instanceMatrix.needsUpdate = true;
      e.computeBoundingSphere();
    }
  }, [matrices]);
  return (
    <instancedMesh
      ref={rRef}
      args={[geometry, RS, matrices.length]}
      castShadow={n}
      receiveShadow={true}
    />
  );
}
function Fe() {
  let e = useLighting((e) => e.sunAzimuthDeg);
  let t = useLighting((e) => e.sunElevationDeg);
  return useMemo(() => {
    let n = (e * Math.PI) / 180;
    let r = (t * Math.PI) / 180;
    return new Vector3(Math.cos(r) * Math.sin(n), Math.sin(r), Math.cos(r) * Math.cos(n));
  }, [e, t]);
}
function LookDevSun({ dir }) {
  let rRef = useRef(null);
  let { sunColor, sunIntensity } = useLighting(
    useShallow((e) => ({
      sunColor: e.sunColor,
      sunIntensity: e.sunIntensity,
    })),
  );
  let o = useThree((e) => e.get);
  useEffect(() => wb(sunColor, sunIntensity), [sunColor, sunIntensity]);
  useLayoutEffect(() => rRef.current?.shadow.camera.updateProjectionMatrix(), []);
  useLayoutEffect(() => {
    let { shadowMap } = o().gl;
    shadowMap.autoUpdate = false;
    return () => {
      shadowMap.autoUpdate = true;
    };
  }, [o]);
  useEffect(() => {
    let { gl, invalidate } = o();
    gl.shadowMap.needsUpdate = true;
    invalidate();
  }, [o, dir, sunColor, sunIntensity]);
  return (
    <directionalLight
      ref={rRef}
      position={dir.clone().multiplyScalar(25)}
      color={sunColor}
      intensity={sunIntensity}
      castShadow={true}
      shadow-mapSize={[2048, 2048]}
      shadow-bias={-0.0004}
      shadow-normalBias={0.025}
      shadow-camera-left={-11}
      shadow-camera-right={11}
      shadow-camera-top={11}
      shadow-camera-bottom={-11}
      shadow-camera-near={5}
      shadow-camera-far={50}
    />
  );
}
function LookDevScene() {
  let e = useLighting((e) => e.hemiSky);
  let t = useLighting((e) => e.hemiGround);
  let n = useLighting((e) => e.hemiIntensity);
  let r = Fe();
  let i = useMemo(
    () => ({
      ground: be(),
      cottage: Ae(),
      roundTree: {
        body: XC(1),
      },
      pines: W.map((e) => ({
        body: ZC(e.seed, e.h),
      })),
      bushes: G.map((e) => ({
        body: QC(e.seed),
      })),
      rocks: {
        body: $C(4),
      },
      lantern: uC(),
      path: Me(q.from, q.to, 5),
      fence: Ne(J),
      ballast: we(),
      rails: Te(),
      sleeper: Ee(),
      sleepers: De(),
      bufferStop: Oe(),
      engine: xC(),
      wagonA: TC(0),
      wagonB: TC(1),
      grassA: ew(0),
      grassB: ew(1),
      pink: nw("petal"),
      yellow: nw("sunflower"),
      pebble: rw(),
    }),
    [],
  );
  let o = useMemo(
    () => ({
      grassA: B({
        count: 80,
        seed: 101,
        keepouts: X,
        scale: [0.8, 1.35],
      }),
      grassB: B({
        count: 55,
        seed: 202,
        keepouts: X,
        scale: [0.8, 1.2],
      }),
      pink: B({
        count: 18,
        seed: 303,
        keepouts: X,
        scale: [0.85, 1.25],
        near: Z,
      }),
      yellow: B({
        count: 16,
        seed: 404,
        keepouts: X,
        scale: [0.85, 1.2],
        near: Z,
      }),
      pebbles: B({
        count: 22,
        seed: 505,
        keepouts: X,
        scale: [0.6, 1.5],
      }),
    }),
    [],
  );
  return (
    <Fragment>
      <LookDevSky sunDir={r} />
      <hemisphereLight color={e} groundColor={t} intensity={n} />
      <LookDevSun dir={r} />
      <mesh geometry={i.ground} material={RS} receiveShadow={true} castShadow={true} />
      <mesh geometry={i.path} material={RS} receiveShadow={true} />
      <mesh geometry={i.fence} material={RS} castShadow={true} receiveShadow={true} />
      <Placed {...V} built={i.cottage}>
        {je.map((e, t) => (
          <ShadowDisc position={e.at} radius={e.radius} key={t} />
        ))}
      </Placed>
      <Placed {...U} built={i.roundTree} />
      {W.map((e, t) => (
        <Placed x={e.x} z={e.z} yaw={t} built={i.pines[t]} key={t} />
      ))}
      {G.map((e, t) => (
        <Placed x={e.x} z={e.z} yaw={t * 2} built={i.bushes[t]} key={t} />
      ))}
      <Placed {...K} built={i.rocks} />
      <Placed {...H} built={i.lantern}>
        <ShadowDisc position={lC} radius={3.2} />
      </Placed>
      <mesh geometry={i.ballast} material={RS} receiveShadow={true} />
      <mesh geometry={i.rails} material={RS} castShadow={true} receiveShadow={true} />
      <Instances geometry={i.sleeper} matrices={i.sleepers} castShadow={true} />
      <Placed x={I.x0 - 0.15} z={I.z} lift={0.1} built={i.bufferStop} />
      <Placed x={Y.engine} z={I.z} lift={L} built={i.engine}>
        <ShadowDisc position={SC} radius={1.4} />
      </Placed>
      <Placed x={Y.wagonA} z={I.z} lift={L} built={i.wagonA} />
      <Placed x={Y.wagonB} z={I.z} lift={L} built={i.wagonB}>
        <ShadowDisc position={Pe} radius={1.5} />
      </Placed>
      <Instances geometry={i.grassA} matrices={o.grassA} />
      <Instances geometry={i.grassB} matrices={o.grassB} />
      <Instances geometry={i.pink} matrices={o.pink} />
      <Instances geometry={i.yellow} matrices={o.yellow} />
      <Instances geometry={i.pebble} matrices={o.pebbles} />
      <OrbitControls
        makeDefault={true}
        enableDamping={true}
        target={[0, 0.6, 0.5]}
        minDistance={6}
        maxDistance={30}
        maxPolarAngle={Math.PI * 0.49}
      />
    </Fragment>
  );
}
export function LookDev({ debug: e }) {
  return (
    <Stage
      debug={e}
      mode="lookdev"
      frameloop={e ? "always" : "demand"}
      camera={{
        position: [11, 6.5, 13],
        fov: 38,
        near: 0.1,
        far: 400,
      }}
    >
      <LookDevScene />
    </Stage>
  );
}
