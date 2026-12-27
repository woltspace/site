// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://woltspace.com',
  integrations: [
    starlight({
      title: 'woltspace',
      // Our own src/pages/404.astro, in the lodge look, serves every missing page.
      disable404Route: true,
      description: 'building at the speed of thought',
      favicon: '/favicon.svg',
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://woltspace.com/og-image.png' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://woltspace.com/og-image.png' } },
      ],
      customCss: ['./src/styles/woltspace.css'],
      components: {
        Header: './src/components/Header.astro',
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/jerpint/woltspace' },
      ],
      // No docs here any more, so nothing to search.
      pagefind: false,
    }),
  ],
});
