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
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { IcosahedronGeometry, Vector3 } from "three";
import { Fi, Ri } from "../CameraRig.jsx";
import { paint } from "../../three/geometry.js";
import { KS } from "../../three/materials.js";
import { hash3, nb } from "../../three/random.js";
import { windUniforms } from "../../three/wind.js";
var Na = {
  radius: 3.4,
  period: 360,
};
function Pa() {
  let e = new Vector3().copy(Fi.start);
  let t = e.clone().negate().normalize();
  let n = new Vector3().crossVectors(t, Ri).normalize();
  let r = new Vector3().crossVectors(n, t);
  let i = t.multiplyScalar(0.93).addScaledVector(n, 0.31).addScaledVector(r, 0.18).normalize();
  return e.addScaledVector(i, 175);
}
function Fa() {
  let e = Pa();
  let t = e.length();
  let n = e.clone().normalize();
  let r = Ri.clone().addScaledVector(n, -n.dot(Ri)).normalize();
  return {
    start: e,
    distance: t,
    e1: n,
    e2: new Vector3().crossVectors(r, n),
  };
}
export function Moon() {
  let eRef = useRef(null);
  let t = useMemo(() => Fa(), []);
  let n = useMemo(
    () =>
      paint(nb(new IcosahedronGeometry(Na.radius, 1), Na.radius * 0.12), (e) => {
        let t = hash3(e, 8.1, 3.3);
        if (t < 0.18) {
          return ["stone", "base"];
        } else if (t < 0.6) {
          return ["stone", "light"];
        } else {
          return ["snow", "base"];
        }
      }),
    [],
  );
  useEffect(() => () => n.dispose(), [n]);
  useFrame(() => {
    let n = eRef.current;
    if (!n) {
      return;
    }
    let r = (windUniforms.uTime.value / Na.period) * Math.PI * 2;
    let { distance, e1, e2 } = t;
    n.position
      .copy(e1)
      .multiplyScalar(Math.cos(r) * distance)
      .addScaledVector(e2, Math.sin(r) * distance);
    n.rotation.y = r * 3;
  });
  return <mesh ref={eRef} geometry={n} material={KS} position={t.start} />;
}
