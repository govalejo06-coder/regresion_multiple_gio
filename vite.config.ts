import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/prediccion_de_ventas/',  // Este debe ser el nombre de tu repositorio en GitHub
});
