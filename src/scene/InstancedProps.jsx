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
