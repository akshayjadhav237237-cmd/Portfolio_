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
