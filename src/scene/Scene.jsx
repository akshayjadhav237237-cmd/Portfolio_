import { useLayoutEffect } from "react";
import { Fragment } from "react/jsx-runtime";
import { useShallow } from "zustand/react/shallow";
import { AdaptiveQuality, WindClock } from "./AdaptiveQuality.jsx";
import { CameraRig } from "./CameraRig.jsx";
import { VisibilityProbe } from "./Chunked.jsx";
import { Clouds } from "./Clouds.jsx";
import { C_, DebugView } from "./DebugView.jsx";
import { FloatingLanterns } from "./FloatingLanterns.jsx";
import { Fog } from "./Fog.jsx";
import { Landmarks } from "./Landmarks.jsx";
import { LanternHill } from "./LanternHill.jsx";
import { Ground, Sea, Seabed } from "./Planet.jsx";
import { Plants } from "./Plants.jsx";
import { Precompile } from "./Precompile.jsx";
import { Sheep } from "./Sheep.jsx";
import { Moon } from "./sky/Moon.jsx";
import { Sky } from "./sky/Sky.jsx";
import { SkyGlow } from "./sky/SkyGlow.jsx";
import { Stars } from "./sky/Stars.jsx";
import { Stations } from "./Stations.jsx";
import { SunLight } from "./SunLight.jsx";
import { Swamp } from "./Swamp.jsx";
import { Track, TunnelArches, Tunnels } from "./Track.jsx";
import { Train } from "./Train.jsx";
import { VeilController } from "./TransitionVeil.jsx";
import { useLighting } from "../state/lighting.js";
import { Sb } from "../three/toonMaterial.js";
export function Scene({ animate: e, debug: t, view: n, frame }) {
  let { hemiSky, hemiGround, hemiIntensity } = useLighting(
    useShallow((e) => ({
      hemiSky: e.hemiSky,
      hemiGround: e.hemiGround,
      hemiIntensity: e.hemiIntensity,
    })),
  );
  useLayoutEffect(() => {
    Sb(true);
    return () => Sb(false);
  }, []);
  return (
    <Fragment>
      <WindClock animate={e} />
      <AdaptiveQuality enabled={e} />
      <VisibilityProbe />
      <Sky />
      <SkyGlow />
      <Stars />
      <Moon />
      <hemisphereLight color={hemiSky} groundColor={hemiGround} intensity={hemiIntensity} />
      <SunLight />
      <Ground />
      <Seabed />
      <Sea />
      <Tunnels />
      <Landmarks />
      <LanternHill animate={e} />
      <Plants />
      <Swamp animate={e} />
      <Sheep animate={e} />
      <Track />
      <FloatingLanterns />
      <TunnelArches />
      <Train animate={e} />
      <Stations debug={t} animate={e} />
      <Clouds animate={e} />
      <Fog />
      {t && n ? (
        <DebugView view={n} />
      ) : (
        <CameraRig animate={e} startFraming={!!C_(frame)} key={frame ?? ""} />
      )}
      <VeilController />
      <Precompile />
    </Fragment>
  );
}
