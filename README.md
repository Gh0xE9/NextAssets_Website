# NextAssets website

Official Chinese / English product website for [NextAssets](https://github.com/Gh0xE9/NextAssets), Gh0xE9's self-hosted attack surface management platform.

This repository is meant to be imported into Vercel (or any static host). It does not include the product source. Screenshots on the site were taken from a local demo; AWS images use a local mock, not a real cloud account.

## Local development

Requirements: Node.js 20 or later, and [pnpm](https://pnpm.io/).

```bash
pnpm install
pnpm dev
```

The dev server prints a local URL (default `http://localhost:5173`).

- Chinese: `/`
- English: `/en/`

```bash
pnpm build
pnpm preview
```

`pnpm build` writes static files to `docs/.vitepress/dist`. If pnpm skips the `esbuild` install script, run `pnpm approve-builds --all` once, or rely on the `pnpm.onlyBuiltDependencies` field already set in `package.json`.

## Deploy on Vercel

1. Push this repository to the git remote Vercel should build from (for example a GitHub mirror of this repo).
2. Import the project in Vercel.
3. Use these settings if they are not detected automatically:
   - Framework preset: Other
   - Build command: `pnpm build`
   - Output directory: `docs/.vitepress/dist`
   - Install command: `pnpm install`
4. Assign a production domain.

After the deployment is live, the routes are:

| Page | Chinese | English |
| --- | --- | --- |
| Home | `/` | `/en/` |
| Introduction | `/guide/introduction` | `/en/guide/introduction` |
| Features | `/guide/features` | `/en/guide/features` |
| UI and lifecycle | `/guide/screenshots` | `/en/guide/screenshots` |
| Lite deploy | `/guide/deploy` | `/en/guide/deploy` |
| AWS asset source | `/guide/aws` | `/en/guide/aws` |
| System configuration | `/guide/configuration` | `/en/guide/configuration` |
| Changelog | `/guide/changelog` | `/en/guide/changelog` |

The site uses VitePress `cleanUrls`, so those paths have no `.html` suffix.

## License and use

Product documentation on this site is for authorized asset inventory and attack-surface management only. NextAssets is not a SAST product and not an automated-attack tool. The source of the product itself is published separately at [github.com/Gh0xE9/NextAssets](https://github.com/Gh0xE9/NextAssets). Author site: [gh0xe9.top](https://gh0xe9.top).
