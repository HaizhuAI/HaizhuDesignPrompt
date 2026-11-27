import { defineConfig } from 'vite'

// GitHub Pages serves the site from /HaizhuDesignPrompt/
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/HaizhuDesignPrompt/' : '/',
  build: { outDir: 'dist', assetsInlineLimit: 0, chunkSizeWarningLimit: 900 },
  server: { port: 5178, host: true },
}))
