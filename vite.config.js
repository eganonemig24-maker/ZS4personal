import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/ZS4personal/',
  server: {
    port: 3000,
    strictPort: false,
  },
  preview: {
    port: 4000,
    strictPort: false,
  },
})
