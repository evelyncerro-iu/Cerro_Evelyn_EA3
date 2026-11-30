import { defineConfig } from 'vite';

export default defineConfig({
  base: '/Cerro_Evelyn_EA3/',
  build: {
    outDir: 'dist',
    emptyOutDir: true
  },
  test: {
    include: ['pruebas/**/*.test.js']
  }
});
