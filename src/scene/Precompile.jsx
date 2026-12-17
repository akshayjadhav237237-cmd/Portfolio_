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
