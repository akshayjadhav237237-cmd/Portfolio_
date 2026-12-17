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
function cachedPromise(e, t, n) {
  if (t in e) {
    return e[t];
  }
  let r = n();
  if (!r) {
    e[t] = undefined;
    return;
  }
  let i = r.then(
    () => {
      e[t] = undefined;
    },
    (n) => {
      e[t] = undefined;
      throw n;
    },
  );
  e[t] = i;
  return i;
}
