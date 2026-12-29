# Eldor for Android

The Next.js site for [Eldor](https://github.com/Vdcds/eldor). The lake, covers, comic, vista and leaf mark are Eldor runtime artwork. The reader preview uses an excerpt from F. Scott Fitzgerald’s *The Great Gatsby* (1925). Its audiobook controls simulate playback without an audio file.

## Development

Use pnpm 10.33 with Node.js 22 or newer. Run `pnpm install --frozen-lockfile` and `pnpm dev`. The site has no required runtime secrets or database. Google Fonts are downloaded at build time and served locally.

## Checks

- `pnpm lint` checks the app with ESLint.
- `pnpm typecheck` generates route types and checks TypeScript.
- `pnpm build` generates the static page and social card.
- `pnpm start` serves the production build.

## Publishing a new Android release

Check the [app releases](https://github.com/Vdcds/eldor/releases) and update the download section in `app/page.tsx` when a public APK is ready. Vercel supplies the production domain for canonical and Open Graph URLs.
