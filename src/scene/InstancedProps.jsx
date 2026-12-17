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
import { useLayoutEffect, useRef } from "react";
export function InstancedProps({ geometry, material, matrices, castShadow: r = false }) {
  let iRef = useRef(null);
  useLayoutEffect(() => {
    let e = iRef.current;
    if (e) {
      matrices.forEach((t, n) => e.setMatrixAt(n, t));
      e.instanceMatrix.needsUpdate = true;
      e.computeBoundingSphere();
    }
  }, [matrices]);
  return (
    <instancedMesh
      ref={iRef}
      args={[geometry, material, matrices.length]}
      castShadow={r}
      receiveShadow={true}
    />
  );
}
