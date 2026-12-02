import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const DEMO_HTML_ROUTES = new Set([
  '/store-demo.html',
  '/product-demo.html',
  '/cart-demo.html',
  '/checkout-demo.html',
  '/offers-demo.html',
  '/about-demo.html',
]);

function spaHtmlRoutesPlugin(): Plugin {
  return {
    name: 'spa-html-routes-fallback',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const urlPath = req.url?.split('?')[0];
        if (urlPath && DEMO_HTML_ROUTES.has(urlPath)) {
          req.url = '/index.html';
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), spaHtmlRoutesPlugin()],
});
