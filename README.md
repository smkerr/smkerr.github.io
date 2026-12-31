# smkerr.github.io

My personal website. Live at <https://smkerr.github.io>.

## What's on the site

- **Home**: a bit about me.
- **Work**: selected projects and publications, each with its own page.
- **CV**: a downloadable PDF.
- **Contact**: how to get in touch.

## How it's built

The site is a static build made with [Astro](https://astro.build) and Tailwind CSS, and published to GitHub Pages by GitHub Actions on every push to `main`. Each entry under Work is a Markdown file in [`src/content/work/`](./src/content/work), and site-wide details such as the name, description and social links live in [`src/site.config.ts`](./src/site.config.ts). Fonts are self-hosted.

## Credits and license

Based on the [astro-starter-portfolio](https://github.com/BracoZS/astro-starter-portfolio) template by BracoZS (see [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)). Released under the [MIT License](./LICENSE).
