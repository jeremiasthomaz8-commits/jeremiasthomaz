# Direction and reference audit

Reference: https://mattis.framer.website/, inspected in a live browser on 2026-10-16 at 1440×960 and 390×844, before implementation.

## Observed system

- Geist sans, semibold display, uppercase; desktop section headings 92px, line height .82, tracking -.05em. Mobile 52px. Body 12–15px, supporting statements 32px.
- Canvas #0b0b0b; orange #ff4500; light #e9e9e9; white #ffffff; secondary dark text #6c6c6c. Colors sampled from computed styles. Orange is an observed primary surface, not an invented accent.
- Desktop edges 30px, center seam at 50%; hero centered in a roughly 740×450 outlined frame at 1440px, with corner registration dots, a huge name and supporting small text. Full viewport opening, quiet metadata at the bottom.
- Orange editorial introduction with large right-aligned heading, portrait, oversized statistic and offset copy. Light transition to work.
- Full viewport sticky project panels: enlarged blurred background image, repeated large project name behind a sharp centered image, small number and discipline metadata. Normal vertical progression, not a horizontal carousel.
- Black services: label left, introductory paragraph in right half, full-width ruled accordion rows. Expanded content aligns with right half. Verified open/close interaction.
- Selected text splits into characters, clipped heading reveals, blur-to-sharp supporting text, counters, looping project-name text, bottom fixed menu appears after the hero. No video element was found.
- Mobile: stacked hero disciplines, compact name and framed panel; introduction reorders portrait and figure; oversized headings retained; project layout simplifies.

## Adaptation

```
Hero       [ logo / navigation               contact ]
           [       framed JEREMIAS THOMAZ            ]
Intro      [ metadata         | DESIGN COM PROPÓSITO ] orange
           [ story            | portrait / 5+        ]
Work intro [ TRABALHOS         | short description   ] light
Projects   [ blurred original / marquee / real image] sticky
Experience [ label / 500+      | EXPERIÊNCIA ...      ] light
Services   [ label            | statement            ] black
           [ numbered row     | expandable content   ]
About      [ tools            | creative statement  ] orange
Clients    [ heading          | verified quotes      ] light
Contact    [ portrait/contact | VAMOS CRIAR JUNTOS   ] black
```

The initial JT monogram has been replaced with the user's supplied transparent logo (`D:/01. Jeremias Thomaz/4x/Asset 6@4x.webp`), preserving the original white and red artwork. It appears in the header, footer and browser/device icons. Never use the Mattis logo or signature. Actual assets from the user's existing public website; retain its content only. All copy in pt-BR. Avoid stock imagery and invented brands, outcomes or project dates. Services 03/04 have typographic previews because no motion/video files were found. Showreel is replaced by a visual introduction using real work. No arbitrary parallax or forced scroll library.

Use Next.js App Router + TypeScript, Motion only for animations. Native anchors and scroll, CSS sticky project panels, IntersectionObserver triggers, transform/opacity scroll values. Reduced motion removes sticky, parallax, marquees and entry movement; server-rendered content is visible before JavaScript. Semantic dialog for project details, native details for services, focus management, Escape support, visible focus and 44px touch targets.

## Content provenance

https://www.jeremiasthomaz.com/ was inspected as a live webpage. Six projects, project categories and alt descriptions, two portraits, business WhatsApp +55 11 95817-2367, and email contato@jeremiasthomaz.com were visible there. Testimonials transcribed exactly with client labels. Project descriptions are neutral deliverable summaries; no new results or project years asserted. Behance URL supplied by user. Instagram unavailable and omitted until configured. The initial thumbnails have since been replaced by the six 1080×1080 PNG originals supplied by the user from `D:/07. Site/CASES`: 01 Design 360, 02 Leatto, 03 Sajotur, 04 Konekta, 05 Naturalle, 06 Mês Portal. WebP copies retain original dimensions, with lossless encoding for the three flat brand graphics.

Plan review: the black/orange palette, numbered rows and uppercase headings are specifically observed in the supplied reference, so retained despite being unsuitable as generic defaults. No template pricing, blog, agency language, unrelated testimonials or imagery carried over.
