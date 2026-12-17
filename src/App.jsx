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
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Fragment } from "react/jsx-runtime";
import { pushHash, useRoute } from "./routing/hash.js";
import { markLoaded } from "./state/loading.js";
import { ErrorBoundary } from "./ui/ErrorBoundary.jsx";
import { Loader } from "./ui/Loader.jsx";
import { TextMode } from "./ui/TextMode.jsx";
import { hasWebGL } from "./utils/webgl.js";
var PlanetApp = lazy(() =>
  import("./PlanetApp.jsx").then((e) => {
    markLoaded("code");
    return e;
  }),
);
var LookDev = lazy(() =>
  import("./LookDev.jsx").then((e) => ({
    default: e.LookDev,
  })),
);
export function App() {
  let { route, debug: t, view: n, frame: r, section: i, noWebGL: a } = useRoute();
  let [stateO, setStateO] = useState(false);
  let c = !a && !stateO && hasWebGL();
  let lRef = useRef(route);
  let uRef = useRef(false);
  useEffect(() => {
    if (route === "text") {
      uRef.current ||= lRef.current === "planet";
    } else {
      uRef.current = false;
    }
    lRef.current = route;
  }, [route]);
  if (route === "lookdev") {
    return (
      <Suspense fallback={null}>
        <LookDev debug={t} />
      </Suspense>
    );
  } else if (route === "text" || !c) {
    return (
      <TextMode
        section={i}
        noWebGL={!c}
        onBack={() => {
          if (uRef.current) {
            window.history.back();
          } else {
            pushHash({
              kind: "landing",
            });
          }
        }}
      />
    );
  } else {
    return (
      <Fragment>
        <ErrorBoundary onError={() => setStateO(true)}>
          <Suspense fallback={null}>
            <PlanetApp debug={t} view={n} frame={r} />
          </Suspense>
        </ErrorBoundary>
        <Loader />
      </Fragment>
    );
  }
}
