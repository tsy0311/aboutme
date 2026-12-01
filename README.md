# Ship Log — Adison Teo's portfolio

A one-page portfolio: six builds since 2022 on a to-scale timeline, with the story and stack behind each.

Live: https://tsy0311.github.io/aboutme/

## How it's built

A single static page, `site/index.html`, with no build step. Libraries load from CDNs, pinned to exact versions with integrity hashes:

- [GSAP](https://github.com/greensock/GSAP) 3.13.0 with ScrollTrigger and SplitText: the headline reveal and the pinned, scrubbed timeline
- [Lenis](https://github.com/darkroomengineering/lenis) 1.1.20: smooth scrolling, synced to the GSAP ticker
- [Vanta](https://github.com/tengbao/vanta) 0.5.24 WAVES on three.js r134: the water behind the hero, loaded only when motion is allowed
- [React Bits](https://github.com/DavidHDev/react-bits) Magnet on React 18.3.1: magnetic buttons, loaded only for mouse users who allow motion. React Bits is MIT + Commons Clause, Copyright (c) 2026 David Haz; the notice is kept in the page source.

Visitors who prefer reduced motion get a still page with no smooth scroll, water or scroll animation.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which publishes `site/` to the `gh-pages` branch that GitHub Pages serves.

To preview locally:

```bash
python3 -m http.server 8000 --directory site
```
