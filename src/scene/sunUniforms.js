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
import { Quaternion, Vector3 } from "three";
export var Mi = {
  uSunDir: {
    value: new Vector3(0, 0.5, 1).normalize(),
  },
};
export var Ni = {
  quaternion: new Quaternion(),
  valid: false,
};
export function Pi(e, t, n, r = new Vector3()) {
  let i = (t * Math.PI) / 180;
  let a = (n * Math.PI) / 180;
  return r
    .set(-Math.sin(i) * Math.cos(a), Math.sin(a), Math.cos(i) * Math.cos(a))
    .applyQuaternion(e);
}
