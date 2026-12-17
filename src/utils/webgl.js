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
var webglCache;
export function hasWebGL() {
  if (webglCache !== undefined) {
    return webglCache;
  }
  try {
    let e = document.createElement("canvas");
    let t = e.getContext("webgl2") ?? e.getContext("webgl");
    webglCache = t !== null;
    t?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    webglCache = false;
  }
  return webglCache;
}
