# Performance pass

The goal was a steady 60fps scroll on mid-range Android phones and older iPhones, with every scene looking and moving exactly as before.

## Before and after

All numbers were measured locally in headless Chromium: Lighthouse mobile preset (simulated slow 4G, 4x CPU throttling) and a 390x844 phone at 2x.

| | Before | After |
|---|---|---|
| Downloaded before the doors are tapped | 9.0 MB | 3.1 MB |
| Downloaded for a full scroll to the end | 9.1 MB | 6.6 MB (music included in both) |
| Music (1.1 MB) | downloaded at page load | downloaded only after the doors open |
| Total Blocking Time | 570 ms | 150 ms |
| Longest main-thread task on startup | 624 ms | 215 ms |
| First Contentful Paint | 1.9 s | 1.2 s |
| Lighthouse LCP | 28.7 s | 10.1 s (see note) |
| CLS | 0 | 0 |
| Lighthouse performance score | 58 | 72 |

On LCP, Lighthouse picks the gate's arch, which sits hidden behind the closed doors. What visitors actually see first is the door seal, which paints at about 1.2 s. The score is held back by that, and by the 3 MB the opening scene still needs. Getting to 90+ would mean cutting the painted art itself, which would change how the site looks.

**Visual check.** Screenshots were taken every 0.6 screen heights through the whole site, on a phone (390x844) and a laptop (1440x900), before and after: 59 positions per device. Page height and every pin position are identical. The only pixel differences left come from re-encoding images (AVIF and phone sizes), with an average difference of 1 to 6 out of 255.

### Images still over 300 KB (WebP, kept to protect the paintings)
H01 lehenga 550 KB, B01-wide 403 KB, B01 395 KB, K01 381 KB (phones and laptops now get a 229 KB crop), E02 367 KB (phones get a 152 KB crop), F01 347 KB (AVIF 180 KB), cloud1-4 300-420 KB (AVIF 65-97 KB, which almost every browser now uses). Converting the detailed paintings to AVIF only saves about 30%, and their quality drops visibly, so they stay WebP.

## Changes, one line each

### Animation
- Temple rising out of the mist: the animated CSS-variable mask (repainted every frame) became a still mask on a wrapper while the picture moves inside it. The pixels are mathematically identical, and it now runs on the compositor.
- River pouring in: same technique, with a 2.2x-wide masked box sliding right while the river slides back left inside it.
- Blessing frame unveil: the `clip-path` tween became two counter-moving translates, so it shows the same pixels without repainting.
- Near clouds: the `blur(2px)` filter on a moving, scaling layer is now baked into `cloud1-soft` and `cloud2-soft`.
- Cloud veil: GSAP `quickSetter` writes straight to the style, and it is redrawn only when its ScrollTrigger updates instead of on every ticker frame. The veil is `visibility:hidden` (no layers, no paint) whenever nothing covers the screen.
- Scene timelines use `force3D: true`, so moving layers stay on the GPU instead of being re-rasterised every time a scrubbed tween ends.
- `will-change` is set only while a scene is on or near the screen (`.live`, using an IntersectionObserver), and taken off after.
- Looping CSS animations (branch breeze, shooting star, hanging-card sway, finale light rays) pause while their section is off screen.
- The stars and petals canvas loop now stops completely when nothing is drawing. Before, it ran every frame forever, and the stars kept redrawing 150 arcs per frame after the gate had scrolled away.
- Petals are paused behind the closed doors. Resizing (including the phone address bar showing or hiding) refits the canvases without re-seeding the petals.
- The countdown ticks only while it is visible, so there are no DOM writes during scroll elsewhere.
- Scrub is unchanged at 0.6 on top of Lenis' 0.085 lerp. That pairing is the site's feel, and raising scrub to 1-1.2 would add lag rather than remove it.
- Each pinned scene already ran as one timeline with one ScrollTrigger, so that was kept. The one-shot text reveals stay as cheap toggle triggers, because `ScrollTrigger.batch` would still create one trigger per element.
- The `letter-spacing` tween on "weds" was kept: it is one short line, and replacing it with transforms would change the glyph spacing.

### ScrollTrigger and Lenis
- Lenis was already driven by `gsap.ticker` with `lagSmoothing(0)` and `ScrollTrigger.update` on scroll, so that was kept.
- Added `ScrollTrigger.config({ ignoreMobileResize: true })`. Scenes are sized in `svh`, so nothing needs re-measuring when the address bar moves. `normalizeScroll` was left off because it fights Lenis.
- There is now one `ScrollTrigger.refresh()` after the doors open and after all images and fonts load, instead of several.
- Startup is split into one small task per scene (`scheduler.yield` or `setTimeout` between them), so there are no long tasks.
- The existing `gsap.matchMedia()` split for Kailash (portrait and landscape) was kept.
- SplitText still splits once into characters, because characters are what animate. The character spans sit inside word wrappers, so they reflow on resize without re-splitting.

### Images
- AVIF versions were added through `<picture>` where AVIF is much smaller at visually identical quality: the clouds (400 KB down to 70-100 KB), arch, branch, trishul, frame, Nandi, temple, hands, joined hands, cards and floral background (`image-set`).
- Phones up to 500 px wide get smaller files sized for 2x: hands, temple and joined hands.
- Portrait crops chosen so `object-fit` and `object-position` show exactly the same pixels: the Shivling waterfall (E02-m), the night stars (stars-m), and the finale (K01-c, used on every screen where the arch window is portrait).
- Every `<img>` and `<source>` has width and height. A global `img{width:auto;height:auto}` keeps the CSS sizes in charge.
- The couple portrait column now has an explicit width, because the screenshot comparison showed the lazy photo resizing it while it loaded.
- Only the opening scene loads eagerly, with `fetchpriority` hints. Everything else is `loading="lazy"`, switched to eager and `img.decode()`d about 1.5 screens before its scene. Photos load the same way.
- Music: `preload="none"`, and the file is fetched only when the doors are opened.

### Fonts and CSS
- Fonts were already self-hosted woff2 Latin and Devanagari subsets with `font-display: swap`. The two fonts used above the fold, Pinyon Script and Cinzel, are now preloaded.
- The fixed `html` gradient (`background-attachment: fixed` makes Chrome repaint the page on every scroll frame) moved onto the already-fixed `.ambient` layer. The pixels are the same.
- Added `contain: layout paint` on every `.scene`.
- `backdrop-filter` is dropped on touch devices for the venue card, RSVP card and countdown tiles. At 78-90% opacity over soft clouds the blur cannot be seen, but it made the phone recompute the backdrop every frame while the clouds drift.
- `mix-blend-mode: screen` stays on the three glow layers, because they don't move and removing it would change the colours.

### Loading
- All scripts are `defer` in `<head>`.
- The closed doors are the loader: the opening scene's art is preloaded and decoded while the seal shows.

### Accessibility and fallbacks
- `prefers-reduced-motion`: no Lenis, no CSS loops, no petals, stars drawn once without twinkle, and no cloud veil. Each scene shows its final picture unpinned and fades in. The doors fade instead of swinging open.
- Low power (`hardwareConcurrency <= 4` or Save-Data): 8 petals on phones and 14 on laptops (normally 12 and 22), 90 stars instead of 150, canvas resolution capped at 1.5x, one less ambient cloud and the far gate clouds hidden, and no frosted glass.

## Not verified here
- Real devices: an Android phone and an older iPhone in Safari. This environment only has headless Chromium, which has no GPU, so the frame-rate claims still need a check on a real phone.
- The Chrome DevTools Performance panel on a real machine.
