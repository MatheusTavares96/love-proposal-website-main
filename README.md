# Forever — Interactive Proposal Website

A romantic, single-page interactive proposal experience: a guided sequence of
screens with playful questions, a photo carousel, a hand-written style love
letter, background music and a confetti celebration.

Built with React, TypeScript, Vite and Tailwind CSS. It is a fully static
website — no server, no database, no API keys.

## Quick start

```sh
npm install
npm run dev
```

Then open http://localhost:8080

## Build for production

```sh
npm run build
```

The finished website is placed in the `dist` folder. That folder is what you
upload to a hosting provider.

## Editing the site

**Read [MANUAL.md](./MANUAL.md)** — it explains, step by step and in plain
language, how to change the text, photos, music, colours and how to deploy.

Almost all wording and images can be changed in a single file:
`src/config/proposalConfig.ts`.

## Scripts

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Runs the site locally with live reload         |
| `npm run build`   | Creates the production `dist` folder           |
| `npm run preview` | Previews the production build locally          |
| `npm run lint`    | Checks the code for mistakes                   |

## Requirements

Node.js 18 or newer.
