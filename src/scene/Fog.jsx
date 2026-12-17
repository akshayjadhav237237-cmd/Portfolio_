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
import { useRef } from "react";
import { Oo } from "../planet/config.js";
import { Li } from "./CameraRig.jsx";
import { useLighting } from "../state/lighting.js";
import { BASE_COLOURS } from "../theme/palette.js";
export function Fog() {
  let eRef = useRef(null);
  let t = useLighting((e) => e.skyBottom);
  useFrame(({ camera }) => {
    let n = eRef.current;
    if (!n) {
      return;
    }
    let r = camera.position.length();
    let i = Oo.radius;
    let a = Math.max(r - i, 0.1);
    let o = Math.sqrt(Math.max(r * r - i * i, 0));
    n.near = a;
    n.far = a + Math.max(o - a, 0.5) / Li;
  });
  return <fog ref={eRef} attach="fog" args={[BASE_COLOURS["sky-plum"], 1, 100]} color={t} />;
}
