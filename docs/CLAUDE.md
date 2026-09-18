# Enrique Alvarez Cosmea — Personal Website

## Project Overview

Single-page personal portfolio website, living in `docs/` so GitHub Pages
can serve it from the `main` branch. Built as a demo project for a
university course (the actual assignment is a fictional-company website;
this project is a smaller, simpler example used to show classmates how easy
it is to build things with Claude Code). Static HTML with one CSS file and
(optionally) one JS file — no build step required. Keep the code simple and
readable: someone with no programming background should be able to open the
files and understand what each part does.

The general rules (language, git workflow, privacy, markitdown, Markdown
lint) live in the root `CLAUDE.md` and apply here too.

## Related Sites

- **Repo**: https://github.com/kcalvar3z/UNIVERSIDAD
- **Live Site**: https://kcalvar3z.github.io/UNIVERSIDAD/
  (once GitHub Pages is enabled with source `main` / folder `/docs`)
- **LinkedIn**: [www.linkedin.com/in/enrique-álvarez-cosmea-
]

## Tech Stack

- **Framework**: Static HTML (no build step, no bundler)
- **Styling**: One external stylesheet, `css/style.css`
- **JavaScript**: Vanilla JS in `js/script.js` — only if actually needed
  (e.g. smooth scroll); don't add JS for things pure CSS can do
- **Hosting**: GitHub Pages
- **Fonts**: Poppins (headings) + Lora (body) via Google Fonts CDN

## File Structure

All paths below are relative to `docs/` (the repo root is the general
university workspace):

```
docs/
├── index.html          # The entire site: hero, about, links, CV, footer
├── css/
│   └── style.css
├── js/
│   └── script.js       # only if needed
├── assets/
│   ├── yo.jpg                          # profile photo
│   └── CV_Enrique_Alvarez_Cosmea.pdf   # up-to-date CV
└── CLAUDE.md           # this file
```

## Local Preview

From the repo root:

```bash
cd docs && python3 -m http.server 8000
```

Then open port 8000 from the Codespace "Ports" tab. Git rules are in the
root `CLAUDE.md` (always show the diff before committing).

## Design System

Inspired by an editorial dark-theme portfolio: warm near-black background,
off-white text, a serif for body copy contrasting with a heavy geometric
sans for headings, and small colored pill badges numbering each section.

### Colors
| Token | Hex | Usage |
|-------|-----|-------|
| Background | `#262523` | Page background, warm near-black |
| Text primary | `#F2F0EB` | Name, headings, body text |
| Text muted | `#8A8883` | Eyebrow labels, captions, footer |
| Accent green | `#A6D93C` | Badge `[01]`, CV download button, link hover |
| Accent pink | `#E84A94` | Section badge `[02]` |
| Accent yellow | `#E8B23C` | Section badge `[03]` |
| Hairline | `rgba(255, 255, 255, 0.12)` | 1px dividers between sections |

Badge text sits on the accent color in `#262523` (dark on bright) for
contrast. Define all colors as CSS custom properties in `:root` at the top
of `css/style.css` so they can be changed in one place.

### Typography
- **Headings**: Poppins, 700, uppercase, `letter-spacing: -0.02em`
  (big section titles like "ABOUT", "LINKS")
- **Body / bio**: Lora, 400 — serif, for the editorial contrast
- **Eyebrow labels & badges**: Poppins, 500, small (`0.75rem`), uppercase,
  `letter-spacing: 0.12em`
- Both fonts from Google Fonts CDN, loaded with a single `<link>` in `<head>`

### Corner Radii
- Buttons and section badges: pill (`999px`)
- Profile photo: sharp (`0px`), as in the reference
- Everything else: `0px`

### Layout
- Single column, max-width `1100px`, centered, `24px` side padding on mobile
- Generous vertical spacing between sections (`96px` desktop / `64px` mobile)
- Each section opens with a numbered pill badge (`[01] — ABOUT`) above a big
  bold heading
- Hero: two columns on desktop (eyebrow + headline left, photo right); stacks
  to one column on mobile with the photo on top
- Links rendered as a simple row of pill buttons that wraps on mobile

### Logo / Branding
No logo needed — just your name as the page heading.

## Page Structure

### index.html (entire site, single page)
1. **Hero** — Profile photo, name, one-line bio/tagline
2. **About** — Short paragraph (2-3 sentences) about who you are
3. **Links** — Buttons/icons: LinkedIn, email (`mailto:`), any other social
   you want to add
4. **CV** — Prominent "Download CV" button linking to the PDF in `assets/`
5. **Footer** — Small copyright line, optional

Do not invent bio text, taglines, or link URLs — ask if something is
missing instead of filling in generic placeholder copy.

## Interactive Features

- Smooth scroll if the page has more than one section to jump to
- Simple hover states on buttons/links (no elaborate animation needed)
- Fully responsive down to mobile — this matters more than any visual flair

## Deployment

### Deploy
Push to `main` on GitHub, then enable **Settings → Pages** (source: `main`
branch, folder `/docs`). No CLI or build step required.

### Requirements
- None beyond a GitHub account — no CLI installs, no login steps

## External Dependencies

- **Google Fonts**: Poppins + Lora via CDN
- **No npm packages** — zero build dependencies

## Common Tasks

### Update the photo or CV
Replace the file in `docs/assets/` with the same filename, or update the path in
`index.html` if the filename changes.

### Change colors
Search for the hex codes listed in the Design System table above and
replace them everywhere they appear.

### Add a new social link
Duplicate an existing link button in the "Links" section of `index.html`
and update the `href` and icon/label.

## Notes

- Keep the single-file architecture — no bundlers, no build steps, no
  frontend frameworks
- Mobile responsiveness matters more than desktop polish for this project
- If in doubt about content (bio, links, colors), ask — don't guess
