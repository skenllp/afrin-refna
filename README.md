# Afrin & Refna — Wedding Invitation

Static site (HTML + CSS + vanilla JS). No build step, no dependencies.
Deploy the folder as-is to Vercel, Netlify, GitHub Pages or any static host.

## Things to edit

| What | Where |
| --- | --- |
| WhatsApp number for wishes, Google Maps links, countdown date | `config.js` |
| Website URL for link previews (WhatsApp / Instagram / Twitter) | run `node set-site-url.js https://your-domain.com` (or edit the 3 `your-domain.example` values in `index.html`) |
| Hero photo | `hero.jpg` |
| Link-preview image (1200 × 630) | `og-image.jpg` |
| Music | `music.mp3` |

Link previews need absolute URLs, so set the site URL once the final domain is confirmed,
then redeploy. Crawlers cache previews — re-scrape in the Facebook Sharing Debugger if needed.

## Local preview

```
npx serve .      # or: python3 -m http.server
```
