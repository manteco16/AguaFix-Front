import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // El front se publica bajo http://<hostname>/app/
  base: '/app/',
});
