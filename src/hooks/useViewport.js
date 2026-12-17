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
