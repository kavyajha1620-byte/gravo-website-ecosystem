import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@gravo/shared-config': path.resolve(__dirname, '../../packages/shared-config/src/index.ts'),
    },
  },
  server: { port: 5174 },
})
