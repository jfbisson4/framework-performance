import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    outDir: 'dist/client',
    target: 'esnext',
    manifest: true,
    rolldownOptions: {
      input: {
        client: 'client/index.ts',
        'initial-load': '../testdata/src/initial-load.css',
        'ssr-images': '../testdata/src/ssr-images.css',
      },
    },
  },
})
