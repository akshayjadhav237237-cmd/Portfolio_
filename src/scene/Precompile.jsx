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
import { useThree } from "@react-three/fiber";
import { useEffect } from "react";
import { markLoaded, nextFrame } from "../state/loading.js";
export function Precompile() {
  let e = useThree((e) => e.gl);
  let t = useThree((e) => e.scene);
  let n = useThree((e) => e.camera);
  let r = useThree((e) => e.invalidate);
  useEffect(() => {
    let i = true;
    e.compileAsync(t, n)
      .catch(() => undefined)
      .then(() => {
        r();
        return nextFrame();
      })
      .then(() => {
        if (i) {
          markLoaded("compile");
        }
      });
    return () => {
      i = false;
    };
  }, [e, t, n, r]);
  return null;
}
