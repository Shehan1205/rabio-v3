# Rabio Software Solutions V3

Visual-review version on `feature/rabio-v3-redesign`. React, TypeScript, Vite, and GSAP; no external font requests or WebGL. The latest pass changes only the cinematic intro.

## Run and verify

```sh
npm run dev -- --host 127.0.0.1
npm run build
npm run lint
```

Open the URL printed by Vite. Production output is in `dist/`.

## Review this version

- Intro: violet and cyan trails enter from the screen edges and continue into source-traced SVG rabbit contours. Matching stroke masks reveal the original artwork progressively during the drawing; the logo image never fades in. The RABIO SOFTWARE SOLUTIONS wordmark follows. The homepage appears after approximately 7.35 seconds, including the exit fade.
- Skip intro or press Escape to continue early. Replay intro is at the bottom of the hero. Playback preserves the current scroll position and returns keyboard focus to its trigger.
- The introduction locks body scrolling and makes the homepage inert. Automatic playback runs once per tab session using `sessionStorage` key `rabio:v3:intro-seen`. When storage is unavailable, the intro remains usable but cannot remember playback across reloads.
- With `prefers-reduced-motion: reduce`, a static brand composition replaces the animation. Continue and Escape work immediately; automatic continuation follows after 1.8 seconds. Hover movement and smooth scrolling are also disabled.
- Review the responsive navigation, services, Release Zoon preview, studio section, and inquiry links. The mobile menu supports Escape and restores focus to its toggle.
- Project inquiries open an email draft to the public address verified in V2's `src/site-contact.ts`. Sending requires the visitor's configured email application; there is no form backend in this version.
- Release Zoon OMS is explicitly in development. Its HTML/CSS illustration is an interface concept, not a working application or a representation of customer data.

## Integration boundaries

| Existing interaction | Boundary in `src/App.tsx` | Next integration step |
| --- | --- | --- |
| Services Carousel | `ServicesSection`, `data-integration="services-carousel"` | Replace the service list while preserving `#services`, its heading, and a keyboard-accessible static fallback. |
| Team Lanyards | `#studio`, `data-integration="team-lanyards"` | Add the actual team interaction beneath the studio introduction using verified team content. |
| Technology Stack | `data-integration="technology-stack"` | Extend this area with the existing stack interaction and an accessible text equivalent. |

The visual foundations are in `src/index.css`: ink, paper, violet, cyan, rules, gutters, section spacing, and easing. Page and intro styles are in `src/App.css`. The exact supplied `public/brand/rabio-logo.png` is used with its aspect ratio preserved; no emblem recreation, recoloring, or distortion.

The new formation is isolated in `src/BrandIntro.tsx` and `src/BrandIntro.css`. Its SVG contour data lives in `src/rabio-geometry.ts`, generated reproducibly with `node scripts/trace-rabio-logo.mjs`. Geometry uses the original 1254 × 1254 pixel coordinates, with 1.15px polyline simplification after 3 × 3 cleanup of isolated alpha noise. The original PNG is unchanged. GSAP draws the outlines and matching masks on one scoped timeline; no opacity tween targets the original image. Browser coverage checks verify a partial reveal during drawing and more than 99.99% source-alpha coverage at completion. Homepage markup, layout, and color tokens are unchanged in the intro revision.

## Verification recorded for this pass

- Production build and ESLint.
- Headless Microsoft Edge: automatic completion, session reload, replay, Skip, Escape, inert background, scroll lock, focus restoration, reduced-motion fallback, mobile menu, valid section anchors, and absence of runtime exceptions.
- Horizontal overflow checked at 320, 390, 768, 1024, and 1440 pixels.
- Desktop and mobile screenshots inspected. Review artifacts live in ignored `artifacts.local/`; local QA helpers are ignored as `*.local.mjs`.

V2 was inspected read-only for its intro approach, service descriptions, and public contact information. No legacy files were changed. No commit, push, or deployment is part of this review pass. Existing carousel, lanyard, and stack interactions are reserved for the next approved iteration.
