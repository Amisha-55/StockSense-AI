import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { cpSync, mkdirSync } from 'node:fs';
export default defineConfig({
  plugins: [tailwindcss(), { name: 'copy-datasets', closeBundle() { mkdirSync('dist/data', { recursive: true }); cpSync('data', 'dist/data', { recursive: true }); } }]
});
