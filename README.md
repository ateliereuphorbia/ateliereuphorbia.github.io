# Atelier Euphorbia

Website of Atelier Euphorbia, live at https://ateliereuphorbia.com: robotic arms, mobile games, ceramics, art gallery, children's toys and video content.

It is served by GitHub Pages from the `main` branch. There is no build step.

- `index.html`: the markup of the main site.
- `site.css`: all styles. `site.js`: the area data, the line drawings and the view switching.
  When you change either file, raise the `?v=` number on its link in `index.html` so browsers fetch the new copy.
- `impressum.html`: the legal notice a German business site needs, linked in the footer.
- `chess-crowd/privacy.html`: the Chess Crowd privacy policy, in English and German. It is the public link for Google Play and the game. It is kept out of search and not linked from the site until the game launches. Keep it the same as the policy in the game.
- `legal.css`: styles for those two pages.
- `404.html`: the "page not found" page.
- `fonts.css` and `fonts/`: Cormorant Garamond and Inter, served from this site under the SIL Open Font License 1.1. Each font's licence text sits beside it in `fonts/OFL-*.txt` and must stay there.
- `images/`: the logo (`logo.svg`, `logo.png`, and `logo-on-dark.svg` for dark backgrounds), the browser-tab icon (`favicon.svg`), the home-screen icon (`icon-180.png`) and the link-preview image (`share.png`).
  The header and footer logo is the `#logo` symbol at the top of `index.html`. Its colours are in `site.css`.
- `images/gallery/`: photographs for the Art gallery page. Each has a large copy (`name.jpg`) and a small one (`name-s.jpg`), without location or camera data. They are listed, with each work's title, material and text, in `works` in `site.js`.
- `robots.txt` and `sitemap.xml`: for search engines. Add any new standalone page to `sitemap.xml`.
- `.well-known/security.txt`: where to report a security problem.
- `CNAME`: the custom domain. Do not change it.

## Security rules

- Nothing is loaded from other servers: no CDNs, web fonts, analytics, trackers or cookies.
- `index.html` carries a strict content security policy: scripts and styles only from this site's own files.
  So no inline `<script>`, no inline `style="..."` attributes and no `on...=` handlers. Put code in `site.js` and styles in `site.css`.
- Text that reaches `innerHTML` goes through `esc()` in `site.js`.
