import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configured for root user site: https://aishwariyakk.github.io/
export default defineConfig({
  base: '/',
  plugins: [react()],
})
