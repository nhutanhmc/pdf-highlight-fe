import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    // Ép Vite gộp tất cả các bản React văng vãi thành 1 bản duy nhất
    dedupe: ['react', 'react-dom'],
  },
  optimizeDeps: {
    // Cấu hình mượt mà cho thư viện PDF
    include: [
      '@react-pdf-viewer/core', 
      '@react-pdf-viewer/default-layout', 
      '@react-pdf-viewer/highlight'
    ]
  }
})