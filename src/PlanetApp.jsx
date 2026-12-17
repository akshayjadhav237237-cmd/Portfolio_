import { useEffect, useLayoutEffect, useState } from "react";
import { prepareScenery } from "./planet/sceneryCache.js";
import { PlanetExperience } from "./PlanetExperience.jsx";
import { initHashSync, syncHash } from "./routing/hashSync.js";
import { useLoading } from "./state/loading.js";
function PlanetApp({ debug: e, view: t, frame: n }) {
  let [stateR, setStateR] = useState(false);
  useLayoutEffect(() => {
    useLoading.getState().reset("compile");
    initHashSync();
    return syncHash();
  }, []);
  useEffect(() => {
    let e = true;
    prepareScenery().then(() => {
      if (e) {
        setStateR(true);
      }
    });
    return () => {
      e = false;
    };
  }, []);
  if (stateR) {
    return <PlanetExperience debug={e} view={t} frame={n} />;
  } else {
    return null;
  }
}
export default PlanetApp;
