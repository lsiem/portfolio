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

# UI work: motion, transitions and 3D skills

| Skill | Use it for |
|---|---|
| `emil-design-eng`, `improve-animations` | New motion, hover and press states; reviewing motion that exists |
| `react-view-transitions` | Moving between pages and states with React's `<ViewTransition>` |
| `gsap-core`, `gsap-react` | Sequences that CSS and view transitions cannot do |
| `threejs-react-three-fiber`, `threejs-fundamentals`, `threejs-geometry`, `threejs-shaders`, `threejs-animation` | 3D scenes, particles, shaders, scroll-driven scenes |
| `threejs-html`, `threejs-accessibility`, `threejs-performance` | Every 3D scene: loading, fallback, keyboard, reduced motion, speed |
| `hallmark` | Layout and type that do not look generated |
| `fix-layout-shift`, `mobile-native` | Jumping content, touch faults |
| `kai` | Checking finished motion in a real browser |
| `web-design-guidelines` | Final checklist review |

The project rules win over every skill. In particular:

- These are instructions only. `gsap`, `three`, `@react-three/fiber` or any other package still needs the owner's OK. Reach for CSS first, then view transitions, then GSAP; use 3D for one deliberate scene, not as decoration on every section. Ignore "recommend GSAP" and "implement all patterns" in the skills.
- No third-party requests. Ignore CDN import maps and `preconnect`. In `@react-three/drei`, avoid `Environment` presets and the default Draco decoder, `Cloud`, matcap and normal-map textures; give `Text` a local font. Check the network tab.
- Every motion respects `prefers-reduced-motion`: view transitions need their own rule for `::view-transition-*`, GSAP needs `gsap.matchMedia()`, 3D shows a still image or frame.
- A 3D scene loads lazily in a client component, never blocks text, links or scrolling, caps the pixel ratio, pauses offscreen, and has HTML that says the same.
- Known faults: GSAP's own `gsap-scrolltrigger` and `gsap-plugins` skills were left out because they contain errors; read gsap.com for those plugins.
- German copy uses sentence case and „ “ quotes; first person is fine.
- The skills may not, without being asked, write files outside the task (`.hallmark/`, `plans/`, previews), install packages or add hooks. Run `kai` against a local build, with `CHROME_PATH` set if Chrome is not installed.

Vendored, all MIT with the license in each folder unless noted. Update by copying the folder again; do not edit in place.

| Source | Commit | Skills | Differences |
|---|---|---|---|
| https://github.com/CloudAI-X/threejs-skills | `9dd1234` | `threejs-fundamentals`, `-geometry`, `-performance`, `-react-three-fiber`, `-shaders` | none |
| https://github.com/cesartevisual/threejs-skills | `5cfa516` | `threejs-accessibility`, `-animation`, `-html` | none |
| https://github.com/greensock/gsap-skills | `aed9cfd` | `gsap-core`, `gsap-react` | none |
| https://github.com/vercel-labs/agent-skills | `18e8440` | `react-view-transitions`, `web-design-guidelines` | compiled copy, README and metadata left out; MIT per its front matter and README, no license file upstream |
| https://github.com/AThevon/genjutsu | `f42b9ab` | `kai` | `allowed-tools` line removed, so it asks before running commands |
| https://github.com/Nutlope/hallmark | `04977e1` | `hallmark` | installers, edit hook, image generator, tests and theme pictures left out |
| https://github.com/emilkowalski/skills | `68bb9f8` | `emil-design-eng`, `improve-animations`, `fix-layout-shift`, `mobile-native` | none |
