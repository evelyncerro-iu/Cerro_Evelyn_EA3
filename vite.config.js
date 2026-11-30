import { defineConfig } from 'vite';

export default defineConfig({
  base: process.env.VITE_RUTA_BASE || '/Cerro_Evelyn_EA3/',
  build: {
    outDir: 'dist',
    emptyOutDir: true
  },
  test: {
    include: ['pruebas/**/*.test.js']
  }
});
