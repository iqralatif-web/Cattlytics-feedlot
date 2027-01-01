import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The published page is one HTML file plus its data files, so the script, styles and small pictures go inline.
const inline = {
  name: 'inline-assets',
  enforce: 'post',
  generateBundle(_, bundle) {
    const html = bundle['index.html'];
    for (const [name, file] of Object.entries(bundle)) {
      if (!/\.(js|css)$/.test(name)) continue;
      const js = name.endsWith('.js');
      const code = js ? file.code.replace(/<\/script/g, '<\\/script') : file.source;
      const tag = js ? new RegExp(`<script[^>]*${name}"[^>]*></script>`) : new RegExp(`<link[^>]*${name}"[^>]*>`);
      html.source = html.source.replace(tag, '');
      html.source = js
        ? html.source.replace('</body>', () => `<script type="module">${code}</script></body>`)
        : html.source.replace('</head>', () => `<style>${code}</style></head>`);
      delete bundle[name];
    }
  },
};

export default defineConfig({
  base: './',
  plugins: [react(), inline],
  build: { modulePreload: false, assetsInlineLimit: 100_000 },
});
