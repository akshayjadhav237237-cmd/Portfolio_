import { useSyncExternalStore } from "react";
var REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
function subscribeReducedMotion(e) {
  let t = window.matchMedia(REDUCED_MOTION);
  t.addEventListener("change", e);
  return () => t.removeEventListener("change", e);
}
export function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
}
