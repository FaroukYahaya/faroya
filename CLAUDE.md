# faroya — personal researcher site

A static, Astro-built personal site for a researcher working in ML and
scientific computing. Three themes (Oxford, Forest, Plum); Oxford is public,
Forest and Plum are available privately via a URL parameter.

## Quick reference — where to add stuff

| I want to… | Edit this |
|---|---|
| Change name, affiliation, email, socials | `src/config/site.ts` |
| Add a news item on Home | `src/data/news.ts` — prepend to the array |
| Add a publication | `src/data/publications.ts` — prepend; the Publications page groups by year automatically |
| Add/edit a course on Teaching | `src/data/teaching.ts` — prepend to `courses` array |
| Add/edit a research project | `src/data/research.ts` — prepend to `projects` array |
| Add a project thumbnail | Drop the image in `public/projects/` and set `thumbnail: '/projects/filename.jpg'` on that project. If omitted, a monogram placeholder is shown. |
| Replace the portrait photo | Drop `public/portrait.jpg` (any JPG/PNG) or change `portrait` in `src/config/site.ts` |
| Write a new blog post | Create `src/content/blog/my-post.md` with frontmatter (`title`, `date`, optional `excerpt`, `tags`) |
| Swap the placeholder portrait | Replace the `.portrait` div in `src/components/Sidebar.astro` with a real `<img>` — or drop `public/portrait.jpg` and reference it |
| Change colors, spacing, type scale | `src/styles/global.css` |
| Edit the top nav | `src/components/TopBar.astro` |

## Themes — how the private switcher works

Six themes are available. **Slate is the public default** — that's all any
regular visitor sees. The others are switched privately via a URL parameter.

| URL | Theme | Feel |
|---|---|---|
| `/` or `?theme=slate` | Slate (default) | Cool off-white, slate-blue ink, mustard accent. Modern/technical. |
| `?theme=oxford` | Oxford | Navy + brick-red on warm cream. Classic faculty page. |
| `?theme=forest` | Forest & Ochre | Forest-green + ochre on warm linen. Organic, bio/sci-adjacent. |
| `?theme=plum` | Plum & Cream | Aubergine + coral on cream. Editorial, most "designed". |
| `?theme=paper` | Paper | Pure white bg, charcoal ink, vermillion accent. Newsprint-minimal. |
| `?theme=midnight` | Midnight | Warm dark mode. Cream ink on near-black, amber accent. |

- Your choice is saved in `localStorage` under the key `site-theme` and
  persists across pages and sessions.
- `?theme=reset` clears the override.

## Fonts — same private-switcher pattern

Four font sets are available. Switch privately via `?font=…`:

| URL | Body / display | UI chrome | Code |
|---|---|---|---|
| default (`?font=fraunces`) | Fraunces | JetBrains Mono | JetBrains Mono |
| `?font=source` | Source Serif 4 | Inter | JetBrains Mono |
| `?font=newsreader` | Newsreader | Inter | JetBrains Mono |
| `?font=plex` | IBM Plex Serif | IBM Plex Sans | IBM Plex Mono |

- Saved as `localStorage.site-font`; `?font=reset` clears.
- The logic lives in the same inline script in `ThemeScript.astro`.
- The picker component is `src/components/FontPicker.astro` and appears
  below the theme picker in the sidebar, gated behind
  `<html data-font-unlocked>` (or any theme-unlock).
- The switcher logic is an inline script in `src/components/ThemeScript.astro`,
  loaded in `<head>` before styles to avoid a flash of the wrong theme.
- `localStorage` is per-browser — you'll need to visit the magic URL once on
  each device you use.

## Theme variables

Defined at the top of `src/styles/global.css` as three `[data-theme="…"]`
blocks. When adding a new colorable element, always drive it from a
variable (`var(--ink)`, `var(--accent)`, etc.) — never hardcode a theme
color in a component style.

Theme-specific touches (portrait shape, button radius, tick on rules, dot
beside the top-bar name) are expressed either as theme-scoped CSS variables
or as `[data-theme="…"] .selector` overrides in `global.css`. The component
markup stays the same across all three themes.

## Running locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # produces dist/
npm run preview    # serve dist/ locally
```

## Deploying

The build output in `dist/` is pure static files. Drop it on Cloudflare
Pages, GitHub Pages, Netlify, or any other static host. Recommended:
Cloudflare Pages pointed at the GitHub repo.

## Design brief

The full design brief that drove v1 is the conversation in which this
project was set up. If you're returning after some time, the visible
design contract is: serious faculty page, not a startup. Fraunces for
display/body; JetBrains Mono for metadata and UI chrome. Two-column grid
with a sticky sidebar. Publications grouped by year. News feed on Home.
