import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // GitHub Pages serves this project from /kenya-attachment-platform/.
  base: '/kenya-attachment-platform/',
  plugins: [react()],
});