import { useSyncExternalStore } from "react";
function $g(e) {
  window.addEventListener("resize", e);
  return () => window.removeEventListener("resize", e);
}
export function useViewportWidth() {
  return useSyncExternalStore(
    $g,
    () => window.innerWidth,
    () => 1280,
  );
}
export function useViewportHeight() {
  return useSyncExternalStore(
    $g,
    () => window.innerHeight,
    () => 800,
  );
}
