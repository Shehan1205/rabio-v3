# Rabio V3 — Dark + Light Editorial

A responsive React + TypeScript + Vite website for Rabio Software Solutions. This homepage was designed directly in the codebase from the supplied brief. No Figma connection or design export was used for this pass.

## Local development

```sh
npm install
npm run dev -- --host 127.0.0.1
npm run lint
npm run build
npm run preview
```

Vite prints the local preview URL. Production assets are emitted to `dist/`. Nothing is committed, pushed, or deployed by these commands.

## Homepage and components

- `src/App.tsx`: route composition and the existing intro lifecycle. Homepage at `/`, Services at `/services`, About at `/about`, and a recovery view for unmatched paths.
- `src/components/Navbar.tsx`: sticky branding, active section underline, accessible mobile disclosure, outside-click/Escape dismissal, and focus restoration.
- `Hero.tsx`, `HeroPolish.css`, and `HeroBackground.css`: the approved editorial hero and full-section `public/images/hero-rabio-selected.png` background. These files and the image remain unchanged during this refinement.
- `ServicesSection.tsx`: exactly three editorial rows linking to `/services#web-applications`, `/services#mobile-applications`, and `/services#business-systems`.
- `src/pages/ServicesPage.tsx` and `src/hooks/useServiceAnchor.ts`: functional service anchor destinations. Positioning waits for local fonts and page load, handles hash changes, and cancels stale work when users move quickly between categories.
- `ProductsSection.tsx`, `ProductCarousel.tsx`, `ProductInterface.tsx`, and `StorefrontConcept.tsx`: Release Zoon OMS and the requested Release Zoon E-commerce concept, with interactive interface studies and product-specific WhatsApp inquiries.
- `ProcessSection.tsx`: Discover, Design, Develop, Deliver, plus a concise studio introduction.
- `ContactSection.tsx`: scroll-reactive outlined CONTACT composition, verified WhatsApp/email/telephone links, and a compact footer adapted from V2's navigation patterns. No unverified social links.
- `ContactOptions.tsx`: native modal contact choices with keyboard focus containment, Escape dismissal, scroll restoration, and return focus.
- `src/pages/AboutPage.tsx`, `TeamLanyards.tsx`, and `src/team-data.ts`: four verified V2 team members, optimized local portraits, keyboard card turning, and restrained drag-driven spring motion. No animation loop runs while settled.
- `src/contact.ts`: centralized contact details verified against V2's `src/site-contact.ts`.
- `src/hooks/useSiteMotion.ts`: shared IntersectionObserver for one-time section reveals, with listener cleanup and reduced-motion support.
- `src/site-data.ts`: typed service and product content, inquiry address, and future genuine product entries.

## Visual system

The approved charcoal, warm off-white, violet, and cyan tokens remain in `src/index.css`. `src/Homepage.css` contains responsive homepage and Services-page styles, scoped to `.site`. Existing `src/App.css` remains loaded to preserve the approved intro's shared styles.

`src/Refinements.css` layers the service-row, product, contact, Services-page, and About-page refinements without changing the approved hero or navbar styling. Navigation component changes are functional: About routes to its own page, and Process no longer activates About.

`src/HomepageTypography.css` self-hosts four Latin WOFF2 font files through the installed Fontsource packages:

| Role | Typeface |
| --- | --- |
| Main headings | Plus Jakarta Sans |
| Italic accents | Instrument Serif Italic |
| Body, navigation, buttons | Inter |
| Technical labels | JetBrains Mono |

Font loading uses `font-display: swap`. Font licenses are included in `public/licenses/` and copied into production output. Icons use the installed Lucide React package.

## Approved intro protection

This homepage pass does not modify `src/BrandIntro.tsx`, `src/BrandIntro.css`, or `src/rabio-geometry.ts`. Their SHA-256 hashes are checked against the start-of-task values during browser QA. The authentic `public/brand/rabio-logo.png` is unchanged. Intro timing, light formation, Skip, Replay, scroll lock, session storage, and reduced-motion behavior remain in the approved implementation. Homepage typography and animation styles are scoped away from the intro.

## Product interaction and content boundaries

Release Zoon OMS is explicitly **in development**. Workflow stages describe the intended product experience; the interface is labeled as a concept. Release Zoon E-commerce is the clothing-store concept requested in the refinement brief. Its source, completed functionality, and production status remain unverified and are labeled accordingly. No customer data, prices, financial amounts, order counts, or performance statistics appear.

The typed carousel supports two slides, pointer drag/touch swipe, arrow keys/Home/End, pagination, resize alignment, and reduced-motion scrolling. Inactive slides are inert. Planned workflow and illustrative garment controls remain interactive and accessible by keyboard.

Add additional slides only when genuine product content is available. Do not duplicate Release Zoon as filler.

## V2 reference provenance

`E:\Rabio ss v2` was inspected read-only. Contact details come from `src/site-contact.ts`; names, Full Stack Engineer roles, and portrait mapping come from `src/about-data.ts`. Optimized JPEG derivatives in `public/team/` were created from V2's `references/team/member-01.png` through `member-04.png` (about 202 KB combined). Original files were not modified.

The hanging-card/flip idea and footer navigation grouping were adapted to V3. The old Three.js physics engine and outdated dependencies were not imported. The new card motion uses a small, cleanup-safe spring calculation and CSS transforms with a static reduced-motion fallback.

## Verification and review

Browser QA uses installed headless Microsoft Edge without an added testing dependency. The refinement pass checks home, Services, and About at 320, 375, 768, 1024, and 1440 pixels; carousel arrows/pagination/keyboard/mouse/touch; card controls; service deep links and history; mobile menu; contact dialog; protected intro controls; reduced motion; runtime errors; and failed asset requests. Exact outcomes and limits are recorded in `docs/refinement-qa.md`.

Local QA helpers use the ignored `*.local.mjs` suffix. Latest review screenshots are in ignored `artifacts.local/`, including `refined-home-1440.png`, `refined-home-375.png`, `refined-about-1440.png`, and `refined-services-1440.png`.

## Deployment requirements and limits

- Configure the eventual static host to serve `index.html` for routes such as `/services` and `/about`. Vite dev/preview already provides this SPA fallback. The deployment host has not been selected or configured.
- WhatsApp links use `94760604398`; email drafts use `rabiosoftwaresolutionofficial@gmail.com`; call links use `tel:+94760604398`. These match V2 configuration. External message delivery and call connectivity were not tested; there is no contact-form backend.
- Both product interfaces are presentation concepts. E-commerce source/screenshots are needed before making production or completed-feature claims. Services detail pages remain intentionally simple.
- Final visual review is required before a subsequent design iteration or publication.
