# Thac · Portfolio V2

[Live website](https://thac.fyi) · [Résumé](https://thac.fyi/Thac-Resume.pdf) · [Renderer walkthrough](https://thac.fyi/projects/portfolio/)

Ten individually addressable case studies, five interactive wire surfaces and keyboard navigation. Press Ctrl+K or Cmd+K to open the command palette.

## Develop

With Node 22 or later, run `node src/build.mjs`, `node --test test.mjs` and `python -m http.server 8080 --directory dist`. Open http://localhost:8080. Static previews use GitHub links and email fallback. Tests use mock network responses.

- Edit project descriptions in `src/data.mjs`, case study content in `src/notes.mjs` and the shared template in `src/home.html`.
- The builder generates `dist/index.html`, project pages, robots.txt and the sitemap. Other assets in dist are hand-authored or supplied media.
- `dist/sculpture.js` projects 14,080 vertices using Canvas 2D. Motion pauses off screen and honours reduced motion.
- `dist/demos.js` contains interactive examples. The prepared audio transcript is for playback. Transcription itself runs in the separate Windows application.

## Production

Netlify builds from main. Configure RESEND_API_KEY and TURNSTILE_SECRET as secret values in the production environment. Use a sending-only key restricted to the portfolio domain. Keep all private values outside the repository.

The contact endpoint accepts same-origin POST requests and checks a Turnstile token server-side. It uses a fixed destination and offers an optional fixed-text receipt. GitHub activity is limited to selected public repositories and cached. Incoming mail forwarding is managed separately in Cloudflare.

