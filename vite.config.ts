import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { basename } from 'node:path';
import { createHash } from 'node:crypto';

// base: './' — относительные пути, чтобы сборка работала на GitHub Pages
// по адресу https://<user>.github.io/<repo>/ без указания имени репозитория.
export default defineConfig({
  base: './',
  plugins: [react()],
  css: {
    preprocessorOptions: {
      // позволяет писать в модулях: @use 'styles/tokens' as *;
      scss: { loadPaths: [fileURLToPath(new URL('./src', import.meta.url))] },
    },
    modules: {
      localsConvention: 'camelCaseOnly',
      // Hero__title__a1b2c — читаемые имена классов в DevTools
      generateScopedName: (local: string, file: string) => {
        const block = basename(file).replace(/\.module\.scss.*$/, '');
        const hash = createHash('md5').update(file + local).digest('base64url').slice(0, 5);
        return `${block}__${local}__${hash}`;
      },
    },
  },
});
