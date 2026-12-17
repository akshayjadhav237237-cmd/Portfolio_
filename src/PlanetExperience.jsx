import { isGalleryStop } from "./content/galleryNav.js";
import { usePageHidden } from "./hooks/usePageHidden.js";
import { useReducedMotion } from "./hooks/useReducedMotion.js";
import { Fi } from "./scene/CameraRig.jsx";
import { Scene } from "./scene/Scene.jsx";
import { Stage } from "./scene/Stage.jsx";
import { useJourney } from "./state/journey.js";
import { Overlay, g_, m_ } from "./ui/Overlay.jsx";
export function PlanetExperience({ debug: e, view: t, frame: n }) {
  let r = useReducedMotion();
  let i = usePageHidden();
  let a = useJourney(
    (e) => e.galleryOpen && e.screen === "journey" && e.card !== null && isGalleryStop(e.card.stop),
  );
  m_();
  g_();
  return (
    <Stage
      debug={e}
      mode="planet"
      frameloop={i || a ? "never" : e || !r ? "always" : "demand"}
      camera={{
        position: Fi.start.toArray(),
        fov: Fi.fov,
        near: Fi.near,
        far: Fi.far,
      }}
      overlay={<Overlay />}
    >
      <Scene animate={!r} debug={e} view={t} frame={n} />
    </Stage>
  );
}
