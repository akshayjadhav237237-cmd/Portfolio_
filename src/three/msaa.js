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
function probeMsaa(e, t) {
  let n = e.getContext();
  if (t <= 0 || typeof n.renderbufferStorageMultisample != "function") {
    return 0;
  }
  let r = n.getParameter(n.MAX_SAMPLES);
  let i = Math.min(t, r);
  if (i <= 0) {
    return 0;
  }
  let a = n.getParameter(n.RENDERBUFFER_BINDING);
  let o = n.createRenderbuffer();
  try {
    n.bindRenderbuffer(n.RENDERBUFFER, o);
    n.renderbufferStorageMultisample(n.RENDERBUFFER, i, n.RGBA8, 1, 1);
    return i;
  } catch {
    return 0;
  } finally {
    n.bindRenderbuffer(n.RENDERBUFFER, a);
    n.deleteRenderbuffer(o);
  }
}
