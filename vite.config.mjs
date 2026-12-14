import { defineConfig } from 'vite';
import * as THREE from "three";

export default defineConfig({
  base: "./",
  build: {
    outDir: './three-scene-plugin/build',
    emptyOutDir: true,
    manifest: true,
    rollupOptions: { input: './main.js' }
  }
})