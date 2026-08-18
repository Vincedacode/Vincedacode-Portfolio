# Portfolio

A minimal, modern one-page portfolio built with React + Vite. Includes a
light/dark theme toggle (with system-preference detection and persistence),
subtle scroll animations, and a layout that reflows cleanly on mobile.

## 1. Install

Requires Node.js 18+.

```bash
npm install
```

## 2. Run locally

```bash
npm run dev
```

Opens at `http://localhost:5173`.

## 3. Build for production

```bash
npm run build
```

Outputs static files to `dist/`, which you can deploy to Vercel, Netlify,
GitHub Pages, or any static host. Preview the production build with
`npm run preview`.

---

## Editing your content

**Almost everything lives in `src/data/content.js`.** Open that one file to
change your name, roles, bio, projects, skills, and links — no component
code needs to change.

- `profile` — name, rotating role titles, availability status, email, social links
- `about` — bio paragraphs and quick stats
- `projects` — add/remove objects freely; the grid reflows automatically
- `skills` — grouped skill lists
- `contact` — heading/body/button text for the closing section

## Removing a section

Each section is its own component. To delete one (say, Skills):

1. Open `src/App.jsx`
2. Remove the `import Skills from "./components/Skills.jsx";` line
3. Remove the `<Skills />` line
4. (Optional) delete `src/components/Skills.jsx`

Nothing else depends on it, so the rest of the site keeps working.

## Adding a new section

Copy an existing simple component (e.g. `About.jsx`) as a starting point,
add its content to `content.js`, then import and place it in `App.jsx`.

## Changing the look

All design tokens (colors, fonts, spacing, radii) are defined once at the
top of `src/styles/index.css` under `:root` and `[data-theme="dark"]`.
Change a value there and it updates everywhere. Component-specific styles
are grouped below the tokens with clear section comments.

- Fonts are loaded in `index.html` via Google Fonts — swap the `<link>`
  href and the `--font-display` / `--font-body` / `--font-mono` variables
  together.
- The accent color is `--accent` (and `--accent-soft` for tinted
  backgrounds) — change both light and dark values to restyle the whole
  site's accent.

## Adding a resume download

Drop a `resume.pdf` into `public/`, then link to it anywhere using
`profile.resumeUrl` (already set to `/resume.pdf` in `content.js`) — e.g.
add `<a href={profile.resumeUrl}>Resume</a>` to the header or hero.

## Project structure

```
src/
  components/     One file per section (Header, Hero, Projects, About, Skills, Contact, Footer)
  context/        ThemeContext.jsx — dark/light mode state + persistence
  data/           content.js — all editable personal content
  styles/         index.css — design tokens + all component styles
  App.jsx         Composes the sections — add/remove sections here
  main.jsx        React entry point
```
