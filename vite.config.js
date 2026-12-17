/*
 * Copyright (c) 2026 Akshay Jadhav. All Rights Reserved.
 * Author: Akshay Jadhav (akshayjadhav237237@gmail.com)
 * GitHub: https://github.com/akshayjadhav237237-cmd
 * License: Proprietary — All Rights Reserved (see LICENSE and COPYRIGHT.md).
 *
 * PROPRIETARY PORTFOLIO CODE: Do not copy, clone, modify, rebrand, redistribute,
 * or use AI tools to reproduce or adapt this codebase without written permission.
 */

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import lanternApi from './dev/lantern-api.js';

export default defineConfig({
  plugins: [react(), lanternApi()],
  build: {
    sourcemap: false,
  },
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
