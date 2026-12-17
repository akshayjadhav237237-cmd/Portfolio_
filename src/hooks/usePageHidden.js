import { useSyncExternalStore } from "react";
function jr(e) {
  document.addEventListener("visibilitychange", e);
  return () => document.removeEventListener("visibilitychange", e);
}
export function usePageHidden() {
  return useSyncExternalStore(
    jr,
    () => document.hidden,
    () => false,
  );
}
