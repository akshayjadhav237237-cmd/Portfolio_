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
import { useShallow } from "zustand/react/shallow";
import { Oo } from "../../planet/config.js";
import { Mi } from "../sunUniforms.js";
import { useLighting } from "../../state/lighting.js";
import { BASE_COLOURS } from "../../theme/palette.js";
export function Sky() {
  let { skyTop, skyBottom, skyHorizon } = useLighting(
    useShallow((e) => ({
      skyTop: e.skyTop,
      skyBottom: e.skyBottom,
      skyHorizon: e.skyHorizon,
    })),
  );
  let r = useMemo(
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
          uSunGlow: {
            value: new Color(BASE_COLOURS.lantern),
          },
          uSunDir: Mi.uSunDir,
          uPlanetRadius: {
            value: Oo.radius + 0.3,
          },
        },
        vertexShader: `
          varying vec3 vWorld;
          void main() {
            vec4 w = modelMatrix * vec4( position, 1.0 );
            vWorld = w.xyz;
            gl_Position = projectionMatrix * viewMatrix * w;
          }`,
        fragmentShader: `
          uniform vec3 uTop, uBottom, uHorizon, uSunGlow, uSunDir;
          uniform float uPlanetRadius;
          varying vec3 vWorld;
          void main() {
            vec3 d = normalize( vWorld - cameraPosition );
            float dist = max( length( cameraPosition ), 1e-3 );
            vec3 toPlanet = -cameraPosition / dist;
            float t = dot( d, toPlanet );
            vec3 col = mix( uTop, uBottom, smoothstep( -0.4, 0.95, t ) );

            // glow just outside the silhouette, fading over about 10 degrees
            float limb = asin( clamp( uPlanetRadius / dist, 0.0, 1.0 ) );
            float off = max( acos( clamp( t, -1.0, 1.0 ) ) - limb, 0.0 );
            vec3 side = d - toPlanet * t;
            vec3 sunSide = uSunDir - toPlanet * dot( uSunDir, toPlanet );
            float s = dot( normalize( side + 1e-5 ), normalize( sunSide + 1e-5 ) );
            vec3 glow = mix( uHorizon, uSunGlow, smoothstep( -0.2, 0.9, s ) * 0.55 );
            col = mix( col, glow, exp( -off * 7.0 ) * 0.45 );

            gl_FragColor = vec4( col, 1.0 );
            #include <colorspace_fragment>
          }`,
      }),
    [],
  );
  useEffect(() => {
    r.uniforms.uTop.value.set(skyTop);
    r.uniforms.uBottom.value.set(skyBottom);
    r.uniforms.uHorizon.value.set(skyHorizon);
  }, [r, skyTop, skyBottom, skyHorizon]);
  useEffect(() => () => r.dispose(), [r]);
  return (
    <mesh material={r} frustumCulled={false} renderOrder={-10}>
      <sphereGeometry args={[450, 32, 16]} />
    </mesh>
  );
}
