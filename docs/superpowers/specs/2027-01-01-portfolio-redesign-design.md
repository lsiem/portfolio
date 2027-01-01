# Portfolio redesign: design

Status: awaiting approval by the site owner.

## Why

The site should convince people who hire or work with product owners, and lead them to write an email or download the CV. Today it reads as a developer portfolio: dark, teal, terminal styling. Everything has equal weight (24 boxes, 66 tags), projects start after the whole career, and the home page is about 13 phone screens long.

## Goals

- Within one screen, a visitor knows: product owner, with an engineering and operations background.
- ELIA and the media library stand out; everything else is easy to scan.
- The home page is clearly shorter on a phone (mockup: about 6 screens instead of 13).
- All text meets 4.5:1 contrast in both themes.

Non-goals: new routes, a CMS, a blog, changes to the CV generator, the skill matrix data or the legal texts.

It fails if it looks like a template, claims something the published content does not support, or reads like a public job search.

## Approaches

1. **Editorial rebuild of the home page (chosen).** New order and hierarchy, lines instead of boxes, light by default. More work, but fixes both the look and the order.
2. **Restyle only.** Swap colours and fonts, keep the structure. Quick, but career still comes first and nothing stands out.
3. **Scroll-told story.** Large animated chapters. Memorable, but slow to scan for a recruiter and heavier on phones.

## Home page, in order

1. **Header:** name, Projects, Career, Skills, Contact, language, theme. On phones, where the links do not fit, name, language and theme only, as today.
2. **Opening:** a headline, one sentence on the current role and location, "Write to me" (email) and "Download CV". Portrait on a flat colour field.
   - DE draft: "Ich habe Software gebaut und betrieben. Heute entscheide ich, was gebaut wird."
   - EN draft: "I've built software and kept it running. Now I decide what gets built."
3. **The path:** 2021 Engineering, 2024 Operations, 2026 Product. This replaces the four statistics and the terminal window.
4. **Two products:** ELIA and the media library, each as problem, role, result. The media library links to its case study. ELIA has no case study link; that page was withdrawn on purpose and stays gone.
5. **More work:** the other six projects as a one-line list, with links where they exist.
6. **Career:** one line per employer, expandable with the native `details` element so it works without JavaScript. The current job starts open. Roles, points, stack and the reference quote stay, inside the expanded part.
7. **Skills:** product, engineering and platform in one line each, certificates, link to the full matrix.
8. **About:** the short description with a link to the about page, and the GitHub calendar when available.
9. **Contact:** full-width colour band with the existing headline "Let's talk about what you're building.", email with copy button, CV, LinkedIn, GitHub.

The mockup omits About, the reference quote and the copy button; they are kept in the build.

## Look

| Token | Light | Dark |
|---|---|---|
| Background | `#eef1f4` | `#12161d` |
| Text | `#171c26` | `#e8ecf1` |
| Secondary text | `#4a5463` (6.8:1) | `#a0abb9` (7.8:1) |
| Line | `#c6cfd7` | `#2d3541` |
| Accent | `#0d6876` (5.7:1) | `#6cc5cf` (9.1:1) |
| Portrait field | `#9fcdd1` | `#1f5660` |

- The accent is the petrol already used in the light theme; it also picks up the portrait's eye colour.
- Headlines in Schibsted Grotesk, a typeface made for news; text stays in Geist. Monospace goes, except for code.
- No cards, glows, grid background, status dots, blinking caret, section numbers or scroll-in effects. Hover and focus states stay. Reduced motion is respected.
- Light is the default. A visitor's stored theme choice still wins.

## Other pages

Skill matrix, case study, about, legal, 404 and share image keep their content and structure, and take on the new colours, type and header.

## Constraints

- No third-party requests. The font is bundled via `@fontsource-variable/schibsted-grotesk` (OFL), the only new dependency.
- Existing colour tokens in `globals.css` get new values; no second token system.
- German and English keep the same shape. All project text comes from already published content.
- The portrait's "KI-generierter Inhalt" label stays visible at every size.
- The portrait cutout has transparent holes in the shirt. They must be filled, or they show on dark backgrounds.
- The theme tests hard-code the dark default and both background colours, so they change with this work. Other tests keep their meaning.

## Left to the builder

Component structure, spacing details, breakpoints and the final short wording of the six list entries.
