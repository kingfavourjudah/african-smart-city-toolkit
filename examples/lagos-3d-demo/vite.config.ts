import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import cesium from 'vite-plugin-cesium';

export default defineConfig({
  plugins: [react(), cesium()],
  define: {
    // Expose CESIUM_ION_TOKEN from environment at build time
    'import.meta.env.CESIUM_ION_TOKEN': JSON.stringify(process.env.CESIUM_ION_TOKEN ?? ''),
  },
});
