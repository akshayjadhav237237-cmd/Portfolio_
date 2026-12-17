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
import {
  BufferAttribute,
  Color,
  DataTexture,
  Euler,
  Matrix4,
  NearestFilter,
  Quaternion,
  RGBAFormat,
  SRGBColorSpace,
  UnsignedByteType,
  Vector3,
} from "three";
import { ConvexGeometry } from "three/examples/jsm/geometries/ConvexGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { MOODS, SHADES, SWATCHES, gr, hr, swatch } from "../theme/palette.js";
export function toFaceted(e) {
  let t = e.index ? e.toNonIndexed() : e.clone();
  t.deleteAttribute("normal");
  t.computeVertexNormals();
  if (t !== e) {
    e.dispose();
  }
  return t;
}
function Vy(e = {}) {
  let t = new Uint8Array(hr * gr * 4);
  MOODS.forEach((n, r) => {
    SHADES.forEach((i, a) => {
      let o = r * SHADES.length + a;
      SWATCHES.forEach((r, a) => {
        let [s, c, l] = swatch(r, i, n, e);
        let u = (o * hr + a) * 4;
        t[u] = s;
        t[u + 1] = c;
        t[u + 2] = l;
        t[u + 3] = 255;
      });
    });
  });
  return t;
}
export function createPaletteTexture(e = {}) {
  let t = new DataTexture(Vy(e), hr, gr, RGBAFormat, UnsignedByteType);
  t.magFilter = NearestFilter;
  t.minFilter = NearestFilter;
  t.generateMipmaps = false;
  t.colorSpace = SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}
export function Uy(e, t) {
  e.image.data.set(Vy(t));
  e.needsUpdate = true;
}
export function swatchColour(e, t = "base", n = new Color()) {
  let [r, i, a] = swatch(e, t, "evening");
  return n.setRGB(r / 255, i / 255, a / 255, SRGBColorSpace);
}
function Gy(e, t = "base") {
  let n = SWATCHES.indexOf(e);
  let r = SHADES.indexOf(t);
  return [(n + 0.5) / hr, (r + 0.5) / gr];
}
export function Ky(e, t) {
  let n = e.getAttribute("uv").getX(t * 3);
  return SWATCHES[Math.min(SWATCHES.length - 1, Math.max(0, Math.floor(n * hr)))];
}
export function paintFaces(e, t) {
  if (e.index) {
    throw Error("paintGeometry needs non-indexed geometry (call toFaceted first)");
  }
  let n = e.getAttribute("position").count;
  let r = new Float32Array(n * 2);
  for (let e = 0; e < n / 3; e++) {
    let [n, i = "base"] = typeof t == "function" ? t(e) : t;
    let [a, o] = Gy(n, i);
    for (let t = 0; t < 3; t++) {
      r[(e * 3 + t) * 2] = a;
      r[(e * 3 + t) * 2 + 1] = o;
    }
  }
  e.setAttribute("uv", new BufferAttribute(r, 2));
  return e;
}
export function composeMatrix({ at = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1] }) {
  return new Matrix4().compose(
    new Vector3(...at),
    new Quaternion().setFromEuler(new Euler(...rot)),
    new Vector3(...scale),
  );
}
export function Yy(e, t, n) {
  let r = t.clone().sub(e);
  let i = r.length();
  r.normalize();
  let a = n
    .clone()
    .sub(r.clone().multiplyScalar(n.dot(r)))
    .normalize();
  let o = new Vector3().crossVectors(r, a);
  let s = new Matrix4().makeBasis(r, a, o);
  s.setPosition(e.clone().add(t).multiplyScalar(0.5));
  return s.multiply(new Matrix4().makeScale(i, 1, 1));
}
export function paint(e, t, n = {}) {
  let r = toFaceted(e);
  r.applyMatrix4(n instanceof Matrix4 ? n : composeMatrix(n));
  if (typeof t != "function") {
    return paintFaces(r, t);
  }
  let i = r.getAttribute("position");
  let a = r.getAttribute("normal");
  let o = {
    normal: new Vector3(),
    centroid: new Vector3(),
  };
  let s = new Vector3();
  return paintFaces(r, (e) => {
    o.normal.fromBufferAttribute(a, e * 3);
    o.centroid.set(0, 0, 0);
    for (let t = 0; t < 3; t++) {
      o.centroid.add(s.fromBufferAttribute(i, e * 3 + t));
    }
    o.centroid.multiplyScalar(1 / 3);
    return t(e, o);
  });
}
export function mergeParts(e) {
  for (let t of e) {
    t.clearGroups();
  }
  let t = mergeGeometries(e, false);
  if (!t) {
    throw Error("mergeGeometries failed (attribute mismatch)");
  }
  e.forEach((e) => e.dispose());
  return t;
}
export function roundedBox(e, t, n, r = 0.06) {
  let i = Math.min(r, e / 2.01, t / 2.01, n / 2.01);
  let [a, o, s] = [e / 2, t / 2, n / 2];
  let c = [];
  for (let e of [-1, 1]) {
    for (let t of [-1, 1]) {
      for (let n of [-1, 1]) {
        c.push(new Vector3(e * (a - i), t * (o - i), n * s));
        c.push(new Vector3(e * (a - i), t * o, n * (s - i)));
        c.push(new Vector3(e * a, t * (o - i), n * (s - i)));
      }
    }
  }
  return new ConvexGeometry(c);
}
export function convexHull(e) {
  return new ConvexGeometry(e);
}
