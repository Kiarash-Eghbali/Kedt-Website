# KEDT Responsive Update — Home & Contact

## Scope
Responsive-only refinement for the homepage (`/`) and contact page (`/contact-me`). No page copy, component order, assets, color palette, typography system, or feature behavior was changed.

## Changes
- Added responsive width and `min-width: 0` safeguards to prevent grid/flex children from forcing horizontal overflow.
- Adjusted the four-card homepage services grid to use two columns on mid-size laptop screens.
- Refined tablet layouts for homepage services, portfolio cards, and contact information cards.
- Improved wrapping for the contact email, social labels, project tags, process steps, and FAQ headings on narrow screens.
- Refined small-phone spacing without changing the existing visual language.
- Added a short-landscape viewport rule so the homepage hero does not feel clipped on compact phones held sideways.

## Validation
- Existing page and component content was preserved; only `Frontend/app/globals.css` received responsive overrides.
- CSS syntax and ZIP integrity checked after packaging.
- A full Next.js build and real-device visual testing remain to be run before production release.
