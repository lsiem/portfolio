# "Where it runs" implementation plan

**Goal:** implement `docs/superpowers/specs/2027-01-01-where-it-runs-design.md`.

**Architecture:** server components plus one new client component (mobile
menu). Tokens stay in `globals.css`. The LED name is generated data in
`src/lib/led-name.ts`, produced by `pnpm build:led`.

- [x] Foundation: Archivo, tokens, light default (`lib/theme.ts`, layout script, toggle)
- [x] LED board: `scripts/build-led.ts`, `components/led-board.tsx`, hero, share image
- [x] Projects: `place` and optional `flow` on `Project`, `components/project-places.tsx`
- [x] Career: `components/career-timeline.tsx` as `<details>` rows with time bars
- [x] Skills, about, contact, header and mobile menu, sub-pages
- [x] Messages: remove unused keys, add new ones in both languages
- [x] Tests, README, review against the Web Interface Guidelines

**Review focus (each has a test):** no sideways scrolling from 320px up; menu
closes on Escape and returns focus; current role open and older ones closed;
no third-party requests; board fully lit under reduced motion.
