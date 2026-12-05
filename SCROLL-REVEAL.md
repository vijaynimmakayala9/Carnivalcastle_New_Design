# Scroll Reveal and viewport rendering

Based on CarnivalCastle-Compact-Responsive.zip. All existing routes, compact formatting, logo loader, booking breadcrumbs, theme settings and media are retained.

- `src/components/Global/ScrollReveal.jsx` is mounted once in the root layout. Explicit `data-scroll-reveal="up"` or `"fade"` markers opt in public headings, cards and groups. It observes below-viewport elements once; visible content is not initially hidden. It discovers newly mounted route content and disconnects on cleanup. Keyboard focus and reduced motion bypass the animation.
- CSS uses opacity and a small vertical translation (8px on mobile, 14px otherwise), 320ms mobile and 460ms desktop, with bounded desktop stagger. No scroll-frame JS loop or external animation library.
- `src/hooks/useNearViewport.js` mounts video elements when the celebration stage approaches within 400px. Only the active and adjacent video nodes mount; distant slides have a decorative fallback. Existing controls, 16:9 frame and in-view playback are preserved. The gallery uses native image lazy loading and `content-visibility:auto` on fixed-track photo cells where supported; the lightbox remains available on interaction.
- Marketing HTML is still server rendered. Forms, booking steps, navigation, checkout and initial hero content are not delayed. This is intentionally not blanket client-only lazy rendering of every section.

## Usage

`<div data-scroll-reveal="up">...</div>` or `<div data-scroll-reveal="fade">...</div>`; exclude a region using `data-no-reveal`.

## Verification

Run `npm ci`, `npm test`, `npm run build`, and `npm run dev`. Automated tests and source syntax/local import checks were performed in the delivery environment. Production build and real browser/device tests were not performed; verify scroll, carousel playback, reduced-motion, keyboard focus and mobile layouts on actual devices.
