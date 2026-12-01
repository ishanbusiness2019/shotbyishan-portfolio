# SHOTBYISHAN — Portfolio

Static, single-page portfolio. No build step, no backend, no paid services. Hosted on GitHub Pages.

```
index.html               page structure + SEO / social-preview tags
data/site-data.js        ← EDIT THIS: every link, credit, caption, contact detail
assets/css/style.css     design
assets/js/main.js        renders the page from the data file
assets/img/              optimized photos (-800 / -1600 .webp), og-image.jpg, favicon.svg
assets/img/yt/           official YouTube thumbnails, stored locally (<videoId>.jpg)
```

## Common edits (all in `data/site-data.js`)

| To… | Change |
|---|---|
| Show your email | `contact.email: "you@domain.com"`. The Email button appears automatically. |
| Add your résumé | Put the PDF in `assets/` and set `contact.resumeUrl: "assets/Your-Resume.pdf"` |
| Change the hero film | `hero.featuredId` → any `id` from `work` |
| Add a hero background loop | Put a short, muted MP4 (≤ 8 MB) in `assets/video/` and set `hero.backgroundVideo` |
| Reorder or feature work | Move items in `work`, set `featured: true/false`. Items with `notes` become case studies. |
| Label a reel | Add `title: "..."` to that reel. |
| Put a reel in the showcase | Export a 9:16 still to `assets/reels/<id>.webp`, then add `poster: "assets/reels/<id>.webp"` to that reel. Reels without visuals stay in the archive only. |
| Change the on-set stills in the showcase | Edit `showcaseStills` |
| Add a Dropbox clip | Share **that one file**, then add `{ title, category, role, url }` to `extraVideos`. Never link the folder. |
| Swap a photo | Put `name-800.webp` and `name-1600.webp` in `assets/img/` and update `gallery` |

Fields left as `""` stay hidden, so nothing half-finished shows.

## Preview locally

YouTube and Instagram players need a real web address (not a double-clicked file):

```
cd shotbyishan-site
python3 -m http.server 8000
```
Then open http://localhost:8000

## Deploy to GitHub Pages

1. Create a **public** repo named `shotbyishan-portfolio`. Pages sites are always public, even from a private repo on paid plans.
2. Upload the contents of this folder to the repo root (including the hidden `.nojekyll` file).
3. Go to Settings → Pages → Source: "Deploy from a branch" → `main` / root → Save.
4. After about a minute the site is live at `https://<username>.github.io/shotbyishan-portfolio/`. Anyone can view it, no GitHub account needed.
5. Set `meta.siteUrl` in the data file, and in `index.html` change `og:image`, `twitter:image` and `og:url` to absolute URLs (`https://<username>.github.io/shotbyishan-portfolio/assets/img/og-image.jpg`) so link previews show the image in iMessage, LinkedIn and email.

Optional: buy a domain (e.g. `shotbyishan.com`) and add it under Settings → Pages → Custom domain.

## Content rules this site follows
- Every YouTube title was checked against YouTube's own listing.
- Instagram captions aren't copied because Instagram blocks automated reading. Reels show through Instagram's official player.
- No invented awards, view counts, dates, clients or endorsements. Credits separate employment, production credits and artist collaborations.
- The BET entry says the pilot was shot and edited, and does not claim it aired.
