import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';
import { bunny } from 'laravel-vite-plugin/fonts';
import tailwindcss from '@tailwindcss/vite';

const isVercel = Boolean(process.env.VERCEL);

export default defineConfig({
    plugins: isVercel
        ? [react(), tailwindcss()]
        : [
              laravel({
                  input: ['resources/css/app.css', 'resources/js/app.jsx'],
                  refresh: true,
                  fonts: [
                      bunny('Instrument Sans', {
                          weights: [400, 500, 600, 700],
                      }),
                  ],
              }),
              react(),
              tailwindcss(),
          ],
    resolve: {
        alias: {
            '@': '/resources/js',
        },
    },
    ...(isVercel
        ? {
              build: {
                  outDir: 'dist',
                  emptyOutDir: true,
              },
          }
        : {}),
    server: {
        watch: {
            ignored: ['**/storage/framework/views/**'],
        },
    },
});
