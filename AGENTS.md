<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project rules

- lsiem.de is DSGVO-scoped: no runtime calls to third parties. Fonts are bundled locally, analytics stay cookieless.
- Content lives in `content/` and `messages/`; German and English must keep the same shape (`pnpm check:content`).
- The public repo must not contain internal system names, roadmap dates or model names of employers.

# UI work: ui-ux-pro-max skill

Use the `ui-ux-pro-max` skill (`.claude/skills/ui-ux-pro-max/`) for design, redesign and UI review. Run it from the repo root:

```bash
python3 .claude/skills/ui-ux-pro-max/scripts/search.py "<query>" --design-system -p "Portfolio"
python3 .claude/skills/ui-ux-pro-max/scripts/search.py "<query>" --domain ux   # or style, color, typography, landing
python3 .claude/skills/ui-ux-pro-max/scripts/search.py "<query>" --stack nextjs # or html-tailwind, react
```

Its results are suggestions. The project rules above win, in particular:

- Never use the Google Fonts links or `@import`s it prints; bundle fonts locally. No CDN scripts, icons or images.
- Change the existing semantic tokens in `src/app/globals.css` instead of adding a second token system, and keep dark and light themes working.
- Prefer the existing CSS animations; adding GSAP or another UI dependency needs the owner's OK.
- Save a design system (`--persist --output-dir .`) only after the owner has approved the direction.

Vendored from https://github.com/nextlevelbuilder/ui-ux-pro-max-skill at `c5bf3c9` (MIT), without `scripts/tests`. To update, copy `.claude/skills/ui-ux-pro-max` from a newer commit and change the hash here.
