# Joben brandbook

Version 1.0, 2026-12-09. Source of truth: `src/app/[locale]/globals.css`, `src/app/[locale]/layout.tsx`, `src/lib/clerk-appearance.ts` and `public/` on `main` (commit 02dfbef). Visual version: `docs/brand/brandbook.html`.

## 1. Essence

- **What Joben is:** a free AI tool that scores a CV for ATS compatibility (0 to 100) and rewrites its weak points.
- **Audience:** job seekers, mainly in Romania. Site in Romanian and English.
- **Personality:** precise, calm, useful. Swiss International style: ink on paper, one green accent, a lot of white space, 1px rules, numbers as heroes.
- **Promise:** you see your score in 30 seconds and know what to fix.

## 2. Logo

- File: `public/jobeneu_logo.jpg`. Green folded-wing mark on black.
- Wordmark: `JOBEN`, uppercase, wide letter-spacing (JetBrains Mono feel), next to the mark (see `public/og-image.png`).
- Navbar usage: 32px square, `object-cover`, alt text "Joben logo".
- Clear space: half the mark's height on every side.
- Minimum size: 24px for the mark.
- Backgrounds: the mark sits on `#0a0a0a` or `#0a0a0e`. On paper (`#fafaf7`) place it inside a black rounded square.
- Gap to close: no SVG or transparent PNG of the mark exists. Export one from the original design file before any print or partner use.

## 3. Color

Light theme (default) and dark theme share the same green.

| Token | Light | Dark | Use |
|---|---|---|---|
| background (paper) | `#fafaf7` | `#0a0a0e` | page |
| foreground (ink) | `#0a0a0a` | `#f5f1eb` | text, black fills |
| card | `#ffffff` | `#12121a` | panels |
| secondary / muted | `#f1f0ea` | `#1b1b25` | quiet fills |
| muted-foreground | `#5c5c57` | `#8a8a92` | secondary text |
| border | `#d9d8d2` | `#2a2a33` | 1px rules |
| input border | `#bdbcb5` | `#4a4a55` | fields |
| **primary (green)** | `#2cb87a` | `#2cb87a` | CTA fill, ring, score ring |
| accent tint | `#e8f6ef` | `#16281f` | selected rows, badges |
| brand (green for text) | `#1f8a5b` | `#2cb87a` | green text and icons |
| success | `#1f8a5b` | `#2cb87a` | status |
| warning | `#8a6100` | `#e0a82e` | status |
| info | `#2f5fb3` | `#6f9be0` | status |
| danger / destructive | `#c2362b` | `#e5645a` | errors |

Rules:

1. Text on a green fill is always `#0a0a0a`, in both themes. Green against paper measures about 2.4:1, so green never carries body text on light backgrounds. Use `#1f8a5b` for green text there.
2. One green per screen region. Green marks the main action and the score.
3. Social carousels use `#0a0a0a` as background.

## 4. Typography

- **Sans (UI, body, headings):** Poppins 400, 500, 600, 700 via `next/font`, variable `--font-poppins`.
- **Mono (labels, numbers, step counters):** JetBrains Mono, variable `--font-jetbrains-mono`. Uppercase with wide tracking for eyebrow labels.
- **Scale:**

| Role | Size |
|---|---|
| label | 0.75rem (12px) |
| body | 1rem |
| body large | 1.25rem |
| H3 | 1.75rem |
| H2 | 2.5rem |
| H1 | clamp(2.5rem, 2rem + 2.5vw, 3.5rem) |
| score number | clamp(4rem, 3rem + 6vw, 7rem) |

- Headings: weight 600 to 700, tight tracking, sentence case.
- The score is the largest element on any page that shows one.

## 5. Shape, depth, motion

- Radius base 0.625rem (10px). Large cards 1rem. Buttons are pills. Clerk forms use sharp corners inside the auth shell.
- Depth comes from surface steps and 1px borders. Shadows are small: card `0 1px 2px / 0 1px 3px` at 4 to 5% ink, pop `0 8px 24px -6px` at 16%.
- Container max width 1200px.
- Easing: `--ease-swiss` = `cubic-bezier(0.22, 1, 0.36, 1)`. Animate only transform, opacity and clip-path.
- Signature motion: title words reveal through a mask with 60ms stagger, 1px rules draw in with `scaleX`, list rows invert to ink on hover with an arrow shift. Each reveal runs once.
- `prefers-reduced-motion` shows the finished state with no animation.

## 6. Components

- **Primary button:** green fill, ink text, pill, hover darkens the green (`--accent-strong`).
- **Secondary button:** transparent, 1px border, ink text.
- **Card:** white (light) or `#12121a` (dark), 1px border, radius 10 to 16.
- **Badge:** pill, mono or small caps, accent tint fill.
- **Score ring:** green stroke, big ink number, `/ 100` in green mono beneath.
- **Focus:** 2px green ring with 2px offset on every focusable element.

## 7. Voice

Write like a sharp recruiter who respects the reader's time.

1. State things directly and affirmatively. No sentence that denies one thing and then states another.
2. No em dashes in any user-facing copy.
3. Specific beats generic: a number, a file name, a section name.
4. No AI filler vocabulary (delve, leverage, seamless, unlock, elevate).
5. Romanian copy uses diacritics. Founder posts on LinkedIn are in Romanian and never use self-labels like "ca founder".
6. Proof rules: never invent testimonials, user counts, reviews or press. The 93 and 94 scores on the homepage and OG image are sample output and are labeled that way. Competitor claims need a public source dated at writing time.
7. File handling claims: say "not saved", never "deleted", for uploaded files in the free scan.

Words to prefer: score, fix, rewrite, tailor, recruiter, ATS, bullet.

## 8. Imagery and social

- Carousels: static 1:1, `#0a0a0a` background, green accent, Poppins. Mon, Wed, Fri at 19:00 on Facebook and Instagram. No video or Reels for now.
- OG images: generated per page (`opengraph-image.tsx`) in the same black, green and cream palette. Default is `public/og-image.png` (1200 by 630).
- Screenshots: real product UI only. Sample data is labeled as sample.

## 9. Accessibility

- Body text contrast at least 4.5:1. Muted text `#5c5c57` on `#fafaf7` passes.
- Visible focus ring everywhere.
- Never rely on color alone for status: pair color with an icon or label.

## 10. Open items

1. Vector logo (SVG) and a light-background lockup.
2. Real social proof (reviews, counts) once they exist, then add to the homepage.
3. Confirm the Free plan "AI evaluations" figure before quoting it anywhere (see `.agents/product-marketing.md`).
