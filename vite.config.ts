import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev
export default defineConfig({
  plugins: [react()],
  base: '/QuizStkblitz/', // This tells Vite your exact GitHub repository path name!
});
