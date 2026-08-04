# Owner's Manual

Everything you need to run, edit and publish this website — written so you can
follow it even if you have never touched code before.

---

## Table of contents

1. [Getting set up](#1-getting-set-up)
2. [How the project is organised](#2-how-the-project-is-organised)
3. [How the website flows](#3-how-the-website-flows)
4. [Common edits](#4-common-edits)
5. [Publishing your site](#5-publishing-your-site)
6. [Troubleshooting](#6-troubleshooting)

---

## 1. Getting set up

### Step 1 — Install Node.js

Download the **LTS** version from <https://nodejs.org> and install it with the
default options. This gives you the `npm` command used below. Node.js 18 or
newer is required.

### Step 2 — Open the project in your editor

**VS Code** (<https://code.visualstudio.com>) or **Antigravity** both work the
same way:

- Open the editor
- Choose **File → Open Folder…**
- Select this project folder (the one containing `package.json`)

### Step 3 — Install the project's building blocks

Open the built-in terminal (**View → Terminal**, or `` Ctrl + ` ``) and run:

```sh
npm install
```

This runs once. It downloads everything the project needs into a `node_modules`
folder. It may take a minute.

### Step 4 — Start the site on your computer

```sh
npm run dev
```

The terminal prints a link like `http://localhost:8080`. Open it in your
browser. Leave the terminal running while you work — every time you save a
file, the browser updates instantly.

To stop it, click the terminal and press `Ctrl + C`.

### Recommended VS Code extensions (optional)

- **Tailwind CSS IntelliSense** — autocomplete for styling
- **ESLint** — highlights mistakes as you type
- **Prettier** — keeps the code neatly formatted

---

## 2. How the project is organised

```text
.
├─ index.html                  Browser tab title + link preview text
├─ package.json                Project settings and commands
├─ netlify.toml / vercel.json  Hosting settings (leave as they are)
│
├─ public/                     Files served exactly as they are
│   ├─ music/
│   │   └─ background-music.mp3   <-- the background song
│   ├─ favicon.ico
│   ├─ robots.txt
│   └─ _redirects             Makes page refreshes work on Netlify
│
└─ src/                        The actual website
    ├─ main.tsx                Starting point (rarely edited)
    ├─ App.tsx                 Page routing (rarely edited)
    ├─ index.css               Colours, fonts and animations
    │
    ├─ config/
    │   └─ proposalConfig.ts   *** ALL TEXT, PHOTOS AND MUSIC SETTINGS ***
    │
    ├─ assets/                 Mascot pictures and couple photos
    │
    ├─ pages/
    │   ├─ Index.tsx           The screen-by-screen flow
    │   └─ NotFound.tsx        The "page not found" screen
    │
    └─ components/
        ├─ FloatingParticles.tsx   Floating hearts/sparkles background
        ├─ ui/
        │   └─ scroll-area.tsx     Scrollbar used by the love letter
        └─ proposal/
            ├─ ActionButton.tsx     The main pink buttons
            ├─ AudioPlayer.tsx      Music button (top-right)
            ├─ BackButton.tsx       Back button (top-left)
            ├─ ConfettiEffect.tsx   Confetti on the last screen
            ├─ EnvelopeIcon.tsx     Animated envelope
            ├─ FloatingNoButton.tsx The "No" button that runs away
            ├─ LoveLetter.tsx       The love letter card
            ├─ PhotoCarousel.tsx    The photo slider
            └─ SayYesModal.tsx      Pop-up shown for "Let me think..."
```

> **Rule of thumb:** if you only want to change words, pictures or the song,
> you never need to leave `src/config/proposalConfig.ts`.

---

## 3. How the website flows

The whole experience is one page that swaps between eight screens, in this
order:

```text
intro  →  honestQuestion  →  loveQuestion  →  finalConfirm
   →  carousel  →  letter  →  final (love letter)  →  celebration
```

That order is defined near the top of `src/pages/Index.tsx`:

```ts
const STEP_ORDER: Step[] = [
  "intro",
  "honestQuestion",
  "loveQuestion",
  "finalConfirm",
  "carousel",
  "letter",
  "final",
  "celebration",
];
```

- The **Back button** (top-left) moves one step backwards in that list.
- The **Music button** (top-right) turns the song on and off.
- The **Replay All** button on the last screen returns to the beginning.

---

## 4. Common edits

### 4.1 Change any wording

Open `src/config/proposalConfig.ts` and edit the text inside the quotation
marks in the `CONTENT` section. For example:

```ts
intro: {
  heading: "I have something special\nto tell you...",
  subtext: "Something that will change everything",
  buttonText: "Tap to Begin",
},
```

- `\n` starts a new line inside a heading.
- Emojis can be typed or pasted directly.
- Keep the quotation marks and the comma at the end of each line.

The love letter lives in the same file under `loveLetter`. Each sentence block
in `paragraphs` is one paragraph — add or remove lines freely:

```ts
paragraphs: [
  "First paragraph...",
  "Second paragraph...",
],
```

### 4.2 Change the couple photos

1. Put your photos in `src/assets/` (JPG, PNG or WebP).
2. At the top of `src/config/proposalConfig.ts`, update the import lines:

```ts
import coupleMeadow from "@/assets/my-photo-1.jpg";
import coupleBeach from "@/assets/my-photo-2.jpg";
import coupleStars from "@/assets/my-photo-3.jpg";
```

To use more or fewer photos, edit the list below it:

```ts
export const CAROUSEL_PHOTOS = [
  { src: coupleMeadow },
  { src: coupleBeach },
  { src: coupleStars },
];
```

**Tip:** keep photos under about 500 KB each so the site stays fast. Free tools
like <https://squoosh.app> can shrink them in seconds.

### 4.3 Change the mascot pictures

Same idea — replace the files in `src/assets/` and update the `MASCOTS` section:

```ts
export const MASCOTS = {
  intro: catCute,        // Screen 1
  honest: catSad,        // Screen 2
  love: catFlowers,      // Screen 3
  final: doodleLove,     // Screen 4
  letter: catHearts,     // Love letter screen
  letterReveal: catAiming, // "Just for you" screen
};
```

Images with a transparent background (PNG or WebP) look best.

### 4.4 Change the background song

1. Put your MP3 in `public/music/`.
2. In `src/config/proposalConfig.ts`, update the file name:

```ts
export const BACKGROUND_MUSIC = {
  src: "/music/my-song.mp3",
  loop: true,
  volume: 0.5, // 0 = silent, 1 = full volume
};
```

To remove music entirely, set `src: null` — the music button then disappears
automatically.

### 4.5 Change the colours

All colours live in `src/index.css`, near the top, inside `:root`. They use the
HSL format `hue saturation lightness`:

```css
--background: 270 25% 6%;   /* page background */
--primary: 330 85% 60%;     /* main pink */
--accent: 340 90% 65%;      /* secondary pink */
--foreground: 0 0% 98%;     /* main text colour */
```

Change these numbers and the entire site re-themes itself. A colour picker such
as <https://hslpicker.com> will give you the three numbers you need.

### 4.6 Change the fonts

The first two lines of `src/index.css` load the fonts from Google Fonts:

```css
@import url("https://fonts.googleapis.com/css2?family=Poppins:...");
@import url("https://fonts.googleapis.com/css2?family=Playfair+Display:...");
```

Pick new fonts at <https://fonts.google.com>, paste the new import links here,
then update the font names in `tailwind.config.ts` under `fontFamily`.

### 4.7 Change the browser tab title and link preview

Open `index.html` and edit:

```html
<title>A Special Message For You 💕</title>
<meta name="description" content="..." />
<meta property="og:title" content="..." />
<meta property="og:description" content="..." />
```

The `og:` lines control how the link looks when shared on WhatsApp, Instagram
or Messenger.

### 4.8 Turn effects on or off

At the bottom of `src/config/proposalConfig.ts`:

```ts
export const ANIMATIONS = {
  particleCount: 25,     // floating hearts in the background
  enableConfetti: true,  // confetti on the final screen
};
```

Set `enableConfetti` to `false` to disable confetti, or lower `particleCount`
(e.g. `10`) for a calmer background.

### 4.9 Remove a screen from the flow

In `src/pages/Index.tsx`, delete the unwanted name from `STEP_ORDER`, then make
sure the screen before it points to the next one. For example, to remove
`loveQuestion`, change this line inside the `honestQuestion` screen:

```tsx
onClick={() => setStep("loveQuestion")}
```

to:

```tsx
onClick={() => setStep("finalConfirm")}
```

---

## 5. Publishing your site

First, always build the site:

```sh
npm run build
```

This creates a folder called `dist`. That folder is the finished website.

### Option A — Netlify drag & drop (easiest, no account setup needed beyond signup)

1. Go to <https://app.netlify.com/drop>
2. Drag the **`dist`** folder onto the page.
3. Wait a few seconds — your site is live and you get a link immediately.

> Drag the `dist` folder, **not** the project folder.

To update the site later: run `npm run build` again and drop the new `dist`
folder onto the same site (Deploys → drag and drop).

### Option B — Netlify with automatic updates (from GitHub)

1. Upload the project folder to a GitHub repository.
2. In Netlify: **Add new site → Import an existing project** and choose the repo.
3. Netlify reads `netlify.toml` and fills these in for you:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Click **Deploy**. Every future change you push updates the site automatically.

### Option C — Vercel

1. Go to <https://vercel.com/new> and import the project (or drag the folder in).
2. Vercel detects Vite automatically. If it asks:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
3. Click **Deploy**.

`vercel.json` is already included so refreshing a page never shows an error.

### Adding your own domain

Both Netlify and Vercel let you connect a custom domain from the site's
settings under **Domains** — follow their on-screen instructions and update
your domain provider's DNS records as shown.

---

## 6. Troubleshooting

**The music does not start on its own.**
This is normal and cannot be avoided — every modern browser blocks audio until
the visitor interacts with the page. The site handles this: it shows a small
"turn on sound" hint and starts the song on the first tap or click. The visitor
can also press the music button in the top-right corner.

**The music button does nothing / no sound.**
Check the file exists at `public/music/background-music.mp3` and that the name
in `proposalConfig.ts` matches exactly (names are case-sensitive). Also confirm
your device is not muted.

**A photo does not show up.**
The file name in the import line must match the real file exactly, including
capital letters and the extension (`.webp` vs `.jpg`). Photos must be inside
`src/assets/`.

**The page is blank after deploying.**
Make sure you uploaded the `dist` folder, not the project folder, and that you
ran `npm run build` first.

**Refreshing a page shows a 404.**
`public/_redirects` (Netlify) and `vercel.json` (Vercel) handle this. Make sure
those files are still present and that you rebuilt after adding them.

**`npm install` or `npm run dev` fails.**
Check your Node.js version with `node -v` — it must be 18 or higher. If it
still fails, delete the `node_modules` folder and run `npm install` again.

**I broke something and want to undo it.**
In VS Code / Antigravity press `Ctrl + Z` (`Cmd + Z` on Mac) to undo. If you
use Git, `git checkout -- .` restores all files to their last saved version.
It is always worth keeping a copy of the original folder before editing.

---

Happy editing 💕
