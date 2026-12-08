import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'three-vendor',
              test: /node_modules[\\/](three|@react-three|postprocessing|three-stdlib)/,
            },
            {
              name: 'motion-vendor',
              test: /node_modules[\\/](gsap|framer-motion|lenis)/,
            },
            {
              name: 'react-vendor',
              test: /node_modules[\\/](react|react-dom)/,
            },
          ],
        },
      },
    },
  },
})
