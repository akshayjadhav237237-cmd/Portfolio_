import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import lanternApi from './dev/lantern-api.js';

export default defineConfig({
  plugins: [react(), lanternApi()],
  optimizeDeps: {
    // Pre-bundle everything up front: the 3D scene is lazy-loaded, so without
    // this Vite discovers these on first visit and forces a reload.
    include: [
      'three',
      'three/examples/jsm/geometries/ConvexGeometry.js',
      'three/examples/jsm/utils/BufferGeometryUtils.js',
      '@react-three/fiber',
      '@react-three/drei',
      '@react-three/postprocessing',
      'gsap',
      'leva',
      'zustand',
      'zustand/react/shallow',
    ],
  },
  css: {
    modules: {
      // Same shape as the production class names (_local_hash_line)
      generateScopedName: '_[local]_[hash:base64:5]',
    },
  },
});
