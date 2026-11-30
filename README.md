# NextAssets website

Official Chinese / English product website for [NextAssets](https://github.com/Gh0xE9/NextAssets), Gh0xE9's self-hosted attack surface management platform.

This repository is meant to be imported into Vercel (or any static host). It does not include the product source. Walkthrough screenshots were taken from an authorized scan of `gh0xe9.top` on Tencent Cloud scanner nodes on 30 November 2026, together with a few clearly labelled local-demo or AWS-mock shots. Secrets are redacted.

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

### Homepage film

The homepage poster is committed at `docs/public/media/poster.jpg`. The 91-second product film is **not** stored in git. To play it on a local or deployed build, copy these files into `docs/public/media/` (they are gitignored):

- `nextassets-promo.mp4`
- `nextassets-promo.webm` (optional)
- `nextassets-promo-720p.mp4` (optional)

If the files are absent, the homepage shows the poster still and does not request a missing video.

## Deploy on Vercel

Do not deploy from this working copy. After the repository is synced to the git remote Vercel should build from (for example a GitHub mirror):

1. Import the project in Vercel.
2. Use these settings if they are not detected automatically:
   - Framework preset: Other
   - Build command: `pnpm build`
   - Output directory: `docs/.vitepress/dist`
   - Install command: `pnpm install`
3. Assign a production domain.
4. If you want the homepage player, upload the film files listed above into `docs/public/media/` on that host, or attach them as part of the build input. Do not commit them.

After the deployment is live, the routes are:

| Page | Chinese | English |
| --- | --- | --- |
| Home | `/` | `/en/` |
| Introduction | `/guide/introduction` | `/en/guide/introduction` |
| Features | `/guide/features` | `/en/guide/features` |
| UI and lifecycle | `/guide/screenshots` | `/en/guide/screenshots` |
| Lite deploy | `/guide/deploy` | `/en/guide/deploy` |
| Cloud node dispatch | `/guide/cloud` | `/en/guide/cloud` |
| Remote nodes and frp | `/guide/frp` | `/en/guide/frp` |
| Asset Center | `/guide/assets` | `/en/guide/assets` |
| Auto-scaling policy | `/guide/autoscale` | `/en/guide/autoscale` |
| Batch operations | `/guide/batch` | `/en/guide/batch` |
| AWS asset source | `/guide/aws` | `/en/guide/aws` |
| System configuration | `/guide/configuration` | `/en/guide/configuration` |
| Changelog | `/guide/changelog` | `/en/guide/changelog` |

The site uses VitePress `cleanUrls`, so those paths have no `.html` suffix.

## License and use

Product documentation on this site is for authorized asset inventory and attack-surface management only. NextAssets is not a SAST product and not an automated-attack tool. The source of the product itself is published separately at [github.com/Gh0xE9/NextAssets](https://github.com/Gh0xE9/NextAssets). Author site: [gh0xe9.top](https://gh0xe9.top).
