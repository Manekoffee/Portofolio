import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    outDir: '../three-scene-plugin/build',
    emptyOutDir: true,
    manifest: true,
    rollupOptions: { input: 'src/scene.js' }
  }
})