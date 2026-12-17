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
