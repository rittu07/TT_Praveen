# Design system: Dr. T. T. Praveen MLA site

The visual world is the Congress flag: a white page, saffron and green used as full-width bands, and real photographs of the work carrying the page. Light only, built for phones read outdoors.

## Colour (app/globals.css)

| Token | Value | Use |
| --- | --- | --- |
| `--bg` / `--surface` | #ffffff | Page and cards |
| `--bg-2` | #f3f6f1 | Photo section ground |
| `--ink` / `--ink-2` / `--ink-3` | #111a14 / #39443d / #5b665f | Text, strongest to quietest |
| `--accent` | #0f7a33 | Buttons, links, request section band (white text 5.4:1) |
| `--accent-strong` | #0a5a25 | Hover, large numbers |
| `--accent-wash` | #e4f2e7 | Thanal section, proof chip |
| `--saffron` | #f7931e | Priorities band, featured card, flag bands (ink text only, never white) |
| `--saffron-strong` | #9a4a00 | Small saffron-coloured text on light grounds (5.6:1 on wash) |
| `--saffron-wash` | #fff1df | Role pill, featured text panel |
| `--flag-green` | #138808 | Flag bands, fact ribbon, top rules, active chip |

Rules: white text only on `--accent` or `--flag-green`. Saffron carries dark ink. The tricolour appears as `.tricolour` (header/footer rule) and `.flag-bands` (hero), nowhere else.

## Type

- Display: Anek Tamil (variable, `font-stretch: 108%`), class `.display`. Headings bold.
- Body: Hind Madurai 400/500/600, 17px base. Tamil gets line-height 1.75 and a smaller heading scale on phones (`h2.display` 1.65rem below 640px) because of long compound words.
- Use `text-wrap-style`, never the `text-wrap` shorthand: the shorthand silently cancels `whitespace-nowrap` / `truncate`.

## Shape and spacing

- Radius `--radius-ui` 10px for cards and photos; buttons and chips are full pills.
- Sections: `py-14` phones, `lg:py-24` desktop; content max width `max-w-7xl`.

## Bilingual rule

Every visible string is rendered in both languages with `<L en ta>` / `<B t>`; CSS on `html[data-lang]` shows one. Photo alt text is swapped by `syncAlts()` from `data-alt-ta` / `data-alt-en`. Content lives in `content/site.ts` and only states facts from the office's own posts.

## Photos

All go through `components/Pic.tsx` (responsive sizes, blurred preview from `content/blur.ts`, lazy unless `priority`). Add a photo: save it to `public/photos/`, add an entry with width, height and a bilingual caption, then regenerate `content/blur.ts`.

## Motion

- One authored moment: the Thanal houses fill in on scroll (opacity + transform only).
- Hero rises in from 0.35 opacity. Buttons press to `scale(0.97)` in 150ms ease-out. Bottom action bar slides with the drawer curve `cubic-bezier(0.32,0.72,0,1)`.
- Hover effects only apply on hover-capable devices (Tailwind v4 default). Reduced motion turns animations off.

## Phone patterns

Photo first in the hero; section chips under the header that highlight the current section; photos in a swipeable snap row; a bottom "Raise a request" bar that hides while the form is visible; all tap targets 40px or more.
