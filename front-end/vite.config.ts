import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  define: {
    global: {}
  },
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
    include: ['stream'], // Ensure stream is bundled during development
  },
  resolve: {
    alias: {
      stream: 'stream-browserify', // Alias stream to stream-browserify
    },
  },
  server: {
    allowedHosts: ["data2.cosmiccapybaras.com"]
  }
});
