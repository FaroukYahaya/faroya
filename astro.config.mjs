import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

import cloudflare from "@astrojs/cloudflare";

// https://astro.build/config
export default defineConfig({
  site: 'https://fyahaya.com',
  trailingSlash: 'ignore',

  build: {
    format: 'directory',
  },

  integrations: [mdx()],

  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
    shikiConfig: {
      // Dual themes — Shiki renders both, the active one is chosen by the
      // site's data-theme attribute. See global.css for the selector.
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      wrap: true,
    },
  },

  // Bind dev server to IPv4 loopback explicitly. On some Windows setups Vite
  // binds only to IPv6 ([::1]) which causes `localhost` to fail silently in
  // browsers that prefer IPv4.
  server: {
    host: '127.0.0.1',
    port: 4321,
  },

  adapter: cloudflare()
});