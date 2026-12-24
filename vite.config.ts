import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // The site sits at the root of its address (https://asmae144.github.io/). In a subfolder its pages and images are not found.
  base: '/',
  plugins: [react()],
  server: { port: 5173, strictPort: true },
  build: { target: 'es2022', chunkSizeWarningLimit: 700 },
})
