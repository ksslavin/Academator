import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import netlify from '@netlify/vite-plugin-tanstack-start'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  server: {
    host: '0.0.0.0',
    port: 8080,
    strictPort: true,
  },
  plugins: [
    devtools(),
    tailwindcss(),
    tanstackStart(),
    // SSR deploys as a Netlify Function. Disable local edge-function
    // emulation: @netlify/edge-functions-dev currently crashes `vite dev`
    // when Deno rejects `--allow-scripts`.
    netlify({
      target: 'function',
      dev: {
        edgeFunctions: {
          enabled: false,
        },
      },
    }),
    viteReact(),
  ],
})

export default config
