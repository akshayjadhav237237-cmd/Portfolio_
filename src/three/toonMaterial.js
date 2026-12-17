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
import { Color, MeshLambertMaterial, ShaderChunk, Vector4 } from "three";
import { BASE_COLOURS, LIGHT_COLOURS, _r } from "../theme/palette.js";
import { _b, vb, windUniforms } from "./wind.js";
export function yb(e = 1, t = e) {
  return {
    uAwake: {
      value: e,
    },
    uLights: {
      value: t,
    },
  };
}
export var bb = {
  bandLow: 0.16,
  bandHigh: 0.5,
  shadowMix: 0.38,
  shadowGain: 0.72,
  midGain: 0.88,
  litGain: 1.02,
  warmth: 0.22,
  ambient: 0.32,
  rim: 0.28,
  glow: 0.9,
};
export var toonUniforms = {
  uBandLow: {
    value: bb.bandLow,
  },
  uBandHigh: {
    value: bb.bandHigh,
  },
  uShadowMix: {
    value: bb.shadowMix,
  },
  uShadowGain: {
    value: bb.shadowGain,
  },
  uMidGain: {
    value: bb.midGain,
  },
  uLitGain: {
    value: bb.litGain,
  },
  uWarmth: {
    value: bb.warmth,
  },
  uAmbient: {
    value: bb.ambient,
  },
  uRim: {
    value: bb.rim,
  },
  uGlowStrength: {
    value: bb.glow,
  },
  uGlowColor: {
    value: new Color(BASE_COLOURS.lantern),
  },
  uGlowPoints: {
    value: Array.from(
      {
        length: 8,
      },
      () => new Vector4(),
    ),
  },
  uGlowCount: {
    value: 0,
  },
  uShadowTint: {
    value: new Color(BASE_COLOURS["shadow-tint"]),
  },
  uSunTint: {
    value: new Color(LIGHT_COLOURS.sun),
  },
  uSunRadiance: {
    value: new Color(LIGHT_COLOURS.sun),
  },
  uMoodRow: {
    value: 0,
  },
  uRowOffset: {
    value: _r,
  },
  uHemiRadial: {
    value: 0,
  },
};
export function Sb(e) {
  toonUniforms.uHemiRadial.value = +!!e;
}
export function Cb(e) {
  toonUniforms.uBandLow.value = e.bandLow;
  toonUniforms.uBandHigh.value = e.bandHigh;
  toonUniforms.uShadowMix.value = e.shadowMix;
  toonUniforms.uShadowGain.value = e.shadowGain;
  toonUniforms.uMidGain.value = e.midGain;
  toonUniforms.uLitGain.value = e.litGain;
  toonUniforms.uWarmth.value = e.warmth;
  toonUniforms.uAmbient.value = e.ambient;
  toonUniforms.uRim.value = e.rim;
  toonUniforms.uGlowStrength.value = e.glow;
}
export function wb(e, t) {
  toonUniforms.uSunTint.value.set(e);
  toonUniforms.uSunRadiance.value.set(e).multiplyScalar(t);
}
export function Tb(e) {
  let t = Math.min(e.length, 8);
  for (let n = 0; n < t; n++) {
    toonUniforms.uGlowPoints.value[n].copy(e[n]);
  }
  toonUniforms.uGlowCount.value = t;
}
var Eb = `
varying vec3 vToonWorld;
`;
var Db = `
{
  vec4 toonWorld = vec4( transformed, 1.0 );
  #ifdef USE_BATCHING
    toonWorld = batchingMatrix * toonWorld;
  #endif
  #ifdef USE_INSTANCING
    toonWorld = instanceMatrix * toonWorld;
  #endif
  vToonWorld = ( modelMatrix * toonWorld ).xyz;
}
`;
var Ob = `
{
  mat4 swayModel = modelMatrix;
  #ifdef USE_INSTANCING
    swayModel = modelMatrix * instanceMatrix;
  #endif
  float swayW = clamp( position.y / uSwayHeight, 0.0, 1.0 );
  vec3 swayOffset = windSway( swayModel[ 3 ].xyz ) * ( uSwayAmount * swayW * swayW );
  transformed += inverse( mat3( swayModel ) ) * swayOffset;
}
`;
var kb = `
{
  mat4 shrinkModel = modelMatrix;
  #ifdef USE_INSTANCING
    shrinkModel = modelMatrix * instanceMatrix;
  #endif
  transformed *= 1.0 - smoothstep( uShrinkNear, uShrinkFar, distance( cameraPosition, shrinkModel[ 3 ].xyz ) );
}
`;
var Ab = `
{
  float fw = clamp( position.y / uFlutterLength, 0.0, 1.0 );
  float wave = sin( uTime * 7.0 - position.y * 9.0 ) + 0.5 * sin( uTime * 11.5 - position.y * 15.0 + 1.3 );
  transformed.z += wave * fw * uFlutterAmount * uWindStrength * ( 0.55 + 0.6 * uGust );
}
`;
var jb = `
{
  float wob = 0.6 * sin( dot( position, vec3( 0.83, 0.41, 0.62 ) ) * 1.1 + uTime * 0.8 )
            + 0.4 * sin( dot( position, vec3( -0.47, 0.77, 0.35 ) ) * 1.9 - uTime * 1.15 );
  transformed += normalize( position ) * wob * uWobble;
}
`;
var Mb = ShaderChunk.lights_fragment_begin.replace(
  "getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal )",
  "toonHemi( hemisphereLights[ i ], geometryNormal )",
);
var Nb = `
#define MAX_GLOW_POINTS 8
uniform float uBandLow, uBandHigh, uShadowMix, uShadowGain, uMidGain, uLitGain, uWarmth, uAmbient, uRim;
uniform float uMoodRow, uRowOffset, uEmissive, uAwake, uLights, uGlowStrength, uHemiRadial;
uniform vec3 uShadowTint, uSunTint, uSunRadiance, uGlowColor;
uniform vec4 uGlowPoints[ MAX_GLOW_POINTS ];
uniform int uGlowCount;
varying vec3 vToonWorld;
float toonDirect = 0.0;

#if NUM_HEMI_LIGHTS > 0
vec3 toonHemi( const in HemisphereLight hemi, const in vec3 normal ) {
  vec3 radialUp = normalize( ( viewMatrix * vec4( normalize( vToonWorld ), 0.0 ) ).xyz );
  vec3 up = normalize( mix( hemi.direction, radialUp, uHemiRadial ) );
  return mix( hemi.groundColor, hemi.skyColor, 0.5 * dot( normal, up ) + 0.5 );
}
#endif

void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
  float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
  float shadow = saturate( dot( directLight.color, vec3( 1.0 ) ) / max( dot( uSunRadiance, vec3( 1.0 ) ), 1e-4 ) );
  toonDirect = max( toonDirect, dotNL * shadow );
}
#undef RE_Direct
#define RE_Direct RE_Direct_Toon
`;
var Pb = `
#ifdef USE_MAP
  vec4 evening = texture2D( map, vMapUv );
  vec4 night = texture2D( map, vMapUv + vec2( 0.0, uRowOffset ) );
  diffuseColor *= mix( evening, night, uMoodRow );
#endif
`;
var Fb = `
#ifdef USE_MAP
  diffuseColor *= texture2D( map, vMapUv );
#endif
`;
var Ib = (e) => (Number.isInteger(e) ? e.toFixed(1) : String(e));
var Lb = `
{
  // M4: a sleeping stop loses colour (saturation, then value) as uAwake drops
  float sleepK = 1.0 - uAwake;
  float luma = dot( diffuseColor.rgb, vec3( 0.2126, 0.7152, 0.0722 ) );
  diffuseColor.rgb = mix( diffuseColor.rgb, vec3( luma ), sleepK * ${Ib(1 - vb.saturation)} ) * ( 1.0 - sleepK * ${Ib(1 - vb.value)} );
  vec3 albedo = diffuseColor.rgb;
  vec3 sunHue = uSunTint / max( max( uSunTint.r, uSunTint.g ), max( uSunTint.b, 1e-4 ) );

  // 3 bands
  vec3 lit = albedo * mix( vec3( 1.0 ), sunHue, uWarmth ) * uLitGain;
  vec3 mid = mix( albedo, uShadowTint, uShadowMix * 0.25 ) * uMidGain;
  vec3 shd = mix( albedo, uShadowTint, uShadowMix ) * uShadowGain;
  float isMid = step( uBandLow, toonDirect );
  float isLit = step( uBandHigh, toonDirect );
  vec3 col = mix( mix( shd, mid, isMid ), lit, isLit );

  // warm rim on silhouette faces (stepped, so it reads as a toy edge highlight)
  float facing = saturate( dot( geometryNormal, geometryViewDir ) );
  float rim = smoothstep( 0.62, 0.78, 1.0 - facing ) * ( 0.35 + 0.65 * isMid );
  col += albedo * sunHue * rim * uRim;

  // light pools around glow points; stronger at night
  float pool = 0.0;
  for ( int i = 0; i < MAX_GLOW_POINTS; i ++ ) {
    if ( i >= uGlowCount ) break;
    float d = length( vToonWorld - uGlowPoints[ i ].xyz ) / uGlowPoints[ i ].w;
    float a = saturate( 1.0 - d );
    pool += a * a;
  }
  col += albedo * uGlowColor * pool * uGlowStrength * ( 0.55 + 0.9 * uMoodRow );

  outgoingLight = col + reflectedLight.indirectDiffuse * uAmbient + albedo * uEmissive * uLights;
}
#include <opaque_fragment>
`;
export function Rb(e, t) {
  e.userData.toon.uEmissive.value = t;
}
export function createToonMaterial({
  palette,
  emissive = 0,
  sway,
  wobble,
  opacity = 1,
  fog = true,
  fade = false,
  flutter,
  plainMap = false,
  wake,
  shrink,
}) {
  let d = wobble !== undefined;
  let f = !!sway || !!d || !!flutter;
  let p = new MeshLambertMaterial({
    map: palette,
    fog: fog,
    opacity: opacity,
    transparent: opacity < 1 || fade,
    flatShading: d || !!flutter,
  });
  if (fade) {
    p.depthWrite = false;
  }
  let m = {
    uEmissive: {
      value: emissive,
    },
    uAwake: wake?.uAwake ?? {
      value: 1,
    },
    uLights: wake?.uLights ?? {
      value: 1,
    },
  };
  if (sway) {
    Object.assign(m, {
      uSwayHeight: {
        value: sway.height,
      },
      uSwayAmount: {
        value: sway.amount,
      },
    });
  }
  if (flutter) {
    Object.assign(m, {
      uFlutterLength: {
        value: flutter.length,
      },
      uFlutterAmount: {
        value: flutter.amount,
      },
    });
  }
  if (d) {
    m.uWobble = {
      value: wobble,
    };
  }
  if (shrink) {
    Object.assign(m, {
      uShrinkNear: {
        value: shrink.near,
      },
      uShrinkFar: {
        value: shrink.far,
      },
    });
  }
  p.userData.toon = m;
  let h = Eb;
  let g = `#include <begin_vertex>
`;
  if (f) {
    h += _b;
  }
  if (sway) {
    h += `uniform float uSwayHeight, uSwayAmount;
`;
    g += Ob;
  }
  if (flutter) {
    h += `uniform float uFlutterLength, uFlutterAmount;
`;
    g += Ab;
  }
  if (d) {
    h += `uniform float uWobble;
`;
    g += jb;
  }
  if (fade) {
    h += `attribute float instanceFade;
varying float vFade;
`;
    g += `vFade = instanceFade;
`;
  }
  if (shrink) {
    h += `uniform float uShrinkNear, uShrinkFar;
`;
    g += kb;
  }
  p.onBeforeCompile = (e) => {
    Object.assign(e.uniforms, toonUniforms, f ? windUniforms : {}, m);
    e.vertexShader = e.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
${h}`,
      )
      .replace("#include <begin_vertex>", g)
      .replace(
        "#include <worldpos_vertex>",
        `#include <worldpos_vertex>
${Db}`,
      );
    e.fragmentShader = e.fragmentShader
      .replace(
        "#include <lights_lambert_pars_fragment>",
        `#include <lights_lambert_pars_fragment>
${Nb}${
          fade
            ? `varying float vFade;
`
            : ""
        }`,
      )
      .replace(
        "#include <map_fragment>",
        (plainMap ? Fb : Pb) +
          (fade
            ? `diffuseColor.a *= vFade;
`
            : ""),
      )
      .replace("#include <lights_fragment_begin>", Mb)
      .replace("#include <opaque_fragment>", Lb);
  };
  p.customProgramCacheKey = () =>
    `toon-v4${sway ? "-sway" : ""}${d ? "-wobble" : ""}${fade ? "-fade" : ""}${flutter ? "-flutter" : ""}${plainMap ? "-plain" : ""}${shrink ? "-shrink" : ""}`;
  return p;
}
