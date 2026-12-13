import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

// En `astro dev`, Astro intercepta rutas sin extensión antes de servir `public/v1/**/index.html`.
// Este middleware sirve directamente el `index.html` de `public/v1` replicando GitHub Pages.
function servePublicV1() {
  const handleV1 = (req, res, next) => {
    if (!req.url) return next();
    const [pathname] = req.url.split('?');
    if (!pathname.startsWith('/v1')) return next();

    const cleanPath = pathname.replace(/^\/+|\/+$/g, '');
    if (cleanPath.includes('.')) return next();

    const candidate = join(process.cwd(), 'public', cleanPath, 'index.html');
    if (existsSync(candidate)) {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.end(readFileSync(candidate));
      return;
    }
    next();
  };

  return {
    name: 'serve-public-v1',
    configureServer(server) {
      server.middlewares.use(handleV1);
    },
  };
}

// Listo para GitHub Pages (compilación estática en dist/)
// - v1 (compilado congelado): public/v1/ -> /v1/es/ y /v1/en/
// - v2 (proyecto base Astro): src/pages/v2/ -> /v2/es/ y /v2/en/
export default defineConfig({
  site: 'https://josefelix007.github.io',
  output: 'static',
  integrations: [mdx()],
  vite: {
    plugins: [tailwindcss(), servePublicV1()],
  },
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark-dimmed',
      },
      wrap: true,
    },
  },
});
