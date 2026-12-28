# Hakata website

The website of [Hakata](https://github.com/hakata-project/hakata), a desktop translator: https://gethakata.com

Built with [Astro](https://astro.build), [Tailwind CSS](https://tailwindcss.com) and [React](https://react.dev). It needs Node.js 22.23.4 or newer and [pnpm](https://pnpm.io) (the version is pinned in `package.json`).

```sh
pnpm install
pnpm dev          # a local server that reloads on every change
pnpm build        # type check, then the site in dist/
```

- Texts: `src/i18n/<language>.json`. The build fails when a language misses a key.
- Page: `src/pages/[...lang].astro`, its blocks in `src/components/`, the interactive ones in `src/components/react/`.
- Pictures, fonts and `CNAME`: `public/`. Screenshots are `public/site/shots/<language>/`, as lossless WebP.

A push to `main` publishes the site through GitHub Actions (`.github/workflows/deploy.yml`). In the repository settings, Pages → Source must be **GitHub Actions**.
