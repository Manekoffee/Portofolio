import { defineConfig } from 'vite'

export default defineConfig({
  base: "./",
  build: {
    outDir: '../three-scene-plugin/build',
    emptyOutDir: true,
    manifest: true,
    rollupOptions: { input: 'src/main.js' }
  }
})