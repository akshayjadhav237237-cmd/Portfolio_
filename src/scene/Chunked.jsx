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
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { Fragment } from "react/jsx-runtime";
import { Sphere } from "three";
import { go, ho, vo } from "./chunking.js";
import { B, Ya, ao, io, no, oo, ro, so } from "./visibility.js";
export function VisibilityProbe() {
  let e = useThree((e) => e.get);
  useLayoutEffect(() => {
    let { scene } = e();
    let n = scene.onBeforeRender;
    scene.onBeforeRender = (e, r, i, ...a) => {
      n.call(scene, e, r, i, ...a);
      no(i, e);
    };
    return () => {
      scene.onBeforeRender = n;
      ro();
    };
  }, [e]);
  return null;
}
var bo = new Uint8Array();
var xo = (e) => (bo.length === e ? bo : new Uint8Array(e).fill(1));
var So = 0.5;
function Co(e, t, n, r, i) {
  let a = t.index;
  let o = (n.starts.length - 1) / n.classes;
  let s = go(a.array, n.starts, r ?? xo(o), n.classes, i);
  t.setDrawRange(0, s);
  a.clearUpdateRanges();
  a.addUpdateRange(0, s);
  a.needsUpdate = true;
  e.visible = s > 0;
  return s;
}
export function ChunkedMesh({
  chunked,
  material: t,
  castShadow: n = false,
  receiveShadow: r = true,
  nearShadow,
  ground = false,
  renderOrder: o = 0,
}) {
  let cRef = useRef(null);
  let lRef = useRef(null);
  let u = useThree((e) => e.get);
  let d = useMemo(() => (n ? ho(chunked) : null), [chunked, n]);
  let fRef = useRef(null);
  let p = useMemo(() => {
    let t = nearShadow
      ? (e, t) => t !== nearShadow.cls || so(e, B.eye, nearShadow.distance)
      : undefined;
    return (n = false) => {
      let r = B.active;
      if (cRef.current && !n) {
        Co(cRef.current, chunked.geometry, chunked, r ? (ground ? B.ground : B.view) : null);
      }
      if (lRef.current && d) {
        let i = d.drawRange.count;
        let a = Co(lRef.current, d, chunked, r ? B.shadow : null, r ? t : undefined);
        if (n && a !== i) {
          u().gl.shadowMap.needsUpdate = true;
        }
      }
      fRef.current = B.eye.clone();
    };
  }, [chunked, d, nearShadow, ground, u]);
  useLayoutEffect(() => {
    lRef.current?.layers.set(1);
    p();
    return Ya(() => p());
  }, [p]);
  useFrame(() => {
    if (nearShadow && B.active && fRef.current && fRef.current.distanceToSquared(B.eye) > So * So) {
      p(true);
    }
  });
  return (
    <Fragment>
      <mesh ref={cRef} geometry={chunked.geometry} material={t} receiveShadow={r} renderOrder={o} />
      {d && <mesh ref={lRef} geometry={d} material={t} castShadow={true} frustumCulled={false} />}
    </Fragment>
  );
}
function To(e, t, n, r, i = 1) {
  let a = e.instanceMatrix.array;
  let o = vo(a, t, n ?? xo(t.starts.length - 1), r, i);
  e.count = o;
  e.instanceMatrix.clearUpdateRanges();
  e.instanceMatrix.addUpdateRange(0, o * 16);
  e.instanceMatrix.needsUpdate = true;
  e.visible = o > 0;
  return o;
}
export function ChunkedInstances({
  geometry,
  material,
  chunked,
  castShadow: r = false,
  receiveShadow: i = true,
  maxDistance,
  shadowDistance,
  stride = 1,
  renderOrder: l = 0,
}) {
  let uRef = useRef(null);
  let dRef = useRef(null);
  let f = useThree((e) => e.get);
  let pRef = useRef(null);
  let m = useMemo(() => {
    let e = (e) => (e === undefined ? undefined : (t) => so(t, B.eye, e));
    let t = e(maxDistance === undefined ? undefined : maxDistance + 1);
    let r = Math.min(
      maxDistance === undefined ? Infinity : maxDistance + 1,
      shadowDistance ?? Infinity,
    );
    let i = e(Number.isFinite(r) ? r : undefined);
    return (e = false) => {
      let r = B.active;
      if (uRef.current) {
        To(uRef.current, chunked, r ? B.view : null, r ? t : undefined, stride);
      }
      if (dRef.current) {
        let t = dRef.current.count;
        let a = To(dRef.current, chunked, r ? B.shadow : null, r ? i : undefined, stride);
        if (e && a !== t) {
          f().gl.shadowMap.needsUpdate = true;
        }
      }
      pRef.current = B.eye.clone();
    };
  }, [chunked, maxDistance, shadowDistance, stride, f]);
  useLayoutEffect(() => {
    for (let e of [uRef.current, dRef.current]) {
      if (e) {
        e.frustumCulled = false;
      }
    }
    dRef.current?.layers.set(1);
    m();
    return Ya(() => m());
  }, [m]);
  useFrame(() => {
    if (
      (maxDistance !== undefined || shadowDistance !== undefined) &&
      B.active &&
      pRef.current &&
      pRef.current.distanceToSquared(B.eye) > So * So
    ) {
      m(true);
    }
  });
  return (
    <Fragment>
      <instancedMesh
        ref={uRef}
        args={[geometry, material, Math.max(1, chunked.count)]}
        receiveShadow={i}
        renderOrder={l}
      />
      {r && (
        <instancedMesh
          ref={dRef}
          args={[geometry, material, Math.max(1, chunked.count)]}
          castShadow={true}
        />
      )}
    </Fragment>
  );
}
var Do = 2;
function Oo(e, t) {
  e.traverse((e) => {
    let n = (e.userData.cullLayers ??= e.layers.mask);
    e.layers.mask = t ? Do : n;
  });
}
export function ko(e, t, n) {
  let r = useMemo(() => oo(t, n), [t, n]);
  useEffect(() => {
    let t = () => {
      let t = e.current;
      if (!t) {
        return;
      }
      let n = ao(r);
      t.visible = n || io(r);
      if (t.visible) {
        Oo(t, !n);
      }
    };
    t();
    return Ya(t);
  }, [e, r]);
}
export function CullGroup({ geometries, children }) {
  let nRef = useRef(null);
  let r = useMemo(() => {
    let t = new Sphere();
    for (let n of geometries) {
      if (n) {
        if (!n.boundingSphere) {
          n.computeBoundingSphere();
        }
        if (t.isEmpty()) {
          t.copy(n.boundingSphere);
        } else {
          t.union(n.boundingSphere);
        }
      }
    }
    return t;
  }, []);
  ko(nRef, r.center, Math.max(r.radius, 0.5));
  return <group ref={nRef}>{children}</group>;
}
