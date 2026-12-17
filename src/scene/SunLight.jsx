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
import { useEffect, useLayoutEffect, useRef } from "react";
import { Vector3 } from "three";
import { useShallow } from "zustand/react/shallow";
import { TIER_SETTINGS } from "../quality.js";
import { useQuality } from "./Stage.jsx";
import { Mi, Ni, Pi } from "./sunUniforms.js";
import { co, lo } from "./visibility.js";
import { useLighting } from "../state/lighting.js";
import { wb } from "../three/toonMaterial.js";
export function SunLight() {
  let eRef = useRef(null);
  let { sunColor, sunIntensity, az, el } = useLighting(
    useShallow((e) => ({
      sunColor: e.sunColor,
      sunIntensity: e.sunIntensity,
      az: e.planetSunAzDeg,
      el: e.planetSunElDeg,
    })),
  );
  let a = useThree((e) => e.get);
  let oRef = useRef(new Vector3());
  let c = useQuality((e) => TIER_SETTINGS[e.tier].shadowMap);
  useLayoutEffect(() => {
    let t = eRef.current;
    if (t) {
      t.shadow.map?.dispose();
      t.shadow.map = null;
      a().gl.shadowMap.needsUpdate = true;
    }
  }, [c, a]);
  useEffect(() => wb(sunColor, sunIntensity), [sunColor, sunIntensity]);
  useLayoutEffect(() => {
    let { shadowMap } = a().gl;
    shadowMap.autoUpdate = false;
    shadowMap.needsUpdate = true;
    eRef.current?.shadow.camera.updateProjectionMatrix();
    eRef.current?.shadow.camera.layers.enable(1);
    return () => {
      shadowMap.autoUpdate = true;
    };
  }, [a]);
  useFrame(({ camera, gl }) => {
    let a = eRef.current;
    if (!a) {
      return;
    }
    let s = Pi(Ni.valid ? Ni.quaternion : camera.quaternion, az, el, Mi.uSunDir.value);
    a.position.copy(s).multiplyScalar(co);
    if (s.distanceToSquared(oRef.current) > 1e-10) {
      oRef.current.copy(s);
      gl.shadowMap.needsUpdate = true;
    }
  });
  return (
    <directionalLight
      ref={eRef}
      color={sunColor}
      intensity={sunIntensity}
      castShadow={c > 0}
      shadow-mapSize={[Math.max(c, 512), Math.max(c, 512)]}
      shadow-bias={-0.0005}
      shadow-normalBias={0.045}
      shadow-camera-left={-lo}
      shadow-camera-right={lo}
      shadow-camera-top={lo}
      shadow-camera-bottom={-lo}
      shadow-camera-near={co - lo}
      shadow-camera-far={co + lo}
    />
  );
}
