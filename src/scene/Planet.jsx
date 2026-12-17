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
import { useEffect, useMemo } from "react";
import { Color, ShaderMaterial } from "three";
import { Oo } from "../planet/config.js";
import { bc, xc } from "../planet/sceneryCache.js";
import { Ii } from "./CameraRig.jsx";
import { ChunkedMesh } from "./Chunked.jsx";
import { Mi } from "./sunUniforms.js";
import { BASE_COLOURS } from "../theme/palette.js";
import { RS, US } from "../three/materials.js";
export function Ground() {
  return (
    <ChunkedMesh
      chunked={bc()}
      material={RS}
      castShadow={true}
      receiveShadow={true}
      ground={true}
    />
  );
}
export function Seabed() {
  return (
    <ChunkedMesh chunked={xc()} material={US} receiveShadow={true} ground={true} renderOrder={1} />
  );
}
var kc = 0.8;
export function Sea() {
  let e = Oo.radius * Ii;
  let t = useMemo(() => {
    let t = Oo.radius + 0.3;
    let n = Math.sqrt(1 - (t / e) ** 2);
    return new ShaderMaterial({
      side: 1,
      transparent: true,
      depthWrite: false,
      blending: 2,
      uniforms: {
        uSun: {
          value: new Color(BASE_COLOURS.lantern),
        },
        uDusk: {
          value: new Color(BASE_COLOURS["dusk-magenta"]),
        },
        uSunDir: Mi.uSunDir,
        uInner: {
          value: n,
        },
        uIntensity: {
          value: kc,
        },
      },
      vertexShader: `
        varying vec3 vWorld;
        varying vec3 vNormalW;
        void main() {
          vec4 w = modelMatrix * vec4( position, 1.0 );
          vWorld = w.xyz;
          vNormalW = normalize( mat3( modelMatrix ) * normal );
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,
      fragmentShader: `
        uniform vec3 uSun, uDusk, uSunDir;
        uniform float uInner, uIntensity;
        varying vec3 vWorld;
        varying vec3 vNormalW;
        void main() {
          vec3 n = normalize( vNormalW );
          vec3 toCam = normalize( cameraPosition - vWorld );
          float facing = -dot( n, toCam ); // 0 at the shell's edge → uInner at the planet's edge
          float rim = pow( clamp( facing / uInner, 0.0, 1.0 ), 1.6 );

          vec3 toPlanet = normalize( -cameraPosition );
          vec3 side = n - toPlanet * dot( n, toPlanet );
          vec3 sunSide = uSunDir - toPlanet * dot( uSunDir, toPlanet );
          float s = dot( normalize( side + 1e-5 ), normalize( sunSide + 1e-5 ) );
          vec3 col = mix( uDusk, uSun, smoothstep( -0.45, 0.65, s ) );

          gl_FragColor = vec4( col * rim * uIntensity, 1.0 );
          #include <colorspace_fragment>
        }`,
    });
  }, [e]);
  useEffect(() => () => t.dispose(), [t]);
  return (
    <mesh material={t} scale={e} renderOrder={2}>
      <sphereGeometry args={[1, 64, 32]} />
    </mesh>
  );
}
