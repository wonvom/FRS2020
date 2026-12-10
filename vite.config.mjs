import { fileURLToPath } from 'node:url';
import { defineConfig, transformWithOxc } from 'vite';

const assetAliases = Object.fromEntries(
  ['assets', 'components', 'views'].map((folder) => [
    folder,
    fileURLToPath(new URL(`./src/${folder}`, import.meta.url)),
  ]),
);

export default defineConfig({
  plugins: [
    {
      name: 'legacy-react-jsx',
      enforce: 'pre',
      transform(code, id) {
        if (/\/src\/.*\.js$/.test(id) && !id.includes('/node_modules/')) {
          return transformWithOxc(code, id, { lang: 'jsx', jsx: { runtime: 'classic' } });
        }
      },
    },
  ],
  resolve: { alias: assetAliases },
  optimizeDeps: {
    noDiscovery: true,
    include: ['react', 'react-dom', 'react-router-dom', 'classnames', 'headroom.js', 'lodash/isEmpty', 'nouislider', 'prop-types', 'react-bootstrap-switch', 'react-datetime', 'react-select', 'react-tagsinput', 'reactstrap'],
  },
  css: {
    preprocessorOptions: {
      scss: { additionalData: "$nucleo-font-path: '/src/assets/fonts';\n", silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'if-function'] },
    },
  },
  server: { port: 3000 },
  build: { outDir: 'build' },
});
