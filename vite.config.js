import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

function devHtmlRewritePlugin() {
  return {
    name: 'dev-html-rewrite',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url === '/' || req.url === '/index.html') {
          req.url = '/pages/index.html';
        } else if (req.url?.startsWith('/services.html')) {
          req.url = req.url.replace('/services.html', '/pages/services.html');
        } else if (req.url?.startsWith('/contact.html')) {
          req.url = req.url.replace('/contact.html', '/pages/contact.html');
        }
        next();
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), devHtmlRewritePlugin()],
  publicDir: false,
  build: {
    outDir: '.build-tmp',
    assetsDir: 'bundle',
    emptyOutDir: true,
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'pages/index.html'),
        services: resolve(__dirname, 'pages/services.html'),
        contact: resolve(__dirname, 'pages/contact.html')
      },
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-motion': ['motion'],
          three: ['three']
        }
      }
    }
  }
});
