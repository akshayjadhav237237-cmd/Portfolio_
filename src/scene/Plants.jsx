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
import { Fragment } from "react/jsx-runtime";
import { vc } from "../planet/sceneryCache.js";
import { Qo } from "../planet/vegetation.js";
import { TIER_SETTINGS } from "../quality.js";
import { ChunkedInstances } from "./Chunked.jsx";
import { Gh, Kh } from "./LanternHill.jsx";
import { useQuality } from "./Stage.jsx";
import { JS, VS, qS } from "../three/materials.js";
export function Plants() {
  let { plants } = vc();
  let t = useQuality((e) => TIER_SETTINGS[e.tier].scatterStride);
  return (
    <Fragment>
      {plants.map(({ kind, model, instances }) => {
        let i = Qo.includes(kind);
        let a = Kh.includes(kind);
        return (
          <ChunkedInstances
            geometry={model}
            material={i ? VS : a ? JS : qS}
            chunked={instances}
            castShadow={i}
            maxDistance={a ? Gh : undefined}
            stride={t}
            key={kind}
          />
        );
      })}
    </Fragment>
  );
}
