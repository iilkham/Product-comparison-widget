import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
export default defineConfig({
  base: '/product-comparison-widget/',
  plugins: [react()],
})
