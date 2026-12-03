# KEDT Homepage Client-Acquisition Update

This update replaces the homepage like/dislike panel with a conversion-focused services section.

## What changed
- Added `components/Home/ProjectCTASection/ProjectCTASection.tsx`.
- Replaced `LikeBox` with `ProjectCTASection` on the homepage.
- Reworked hero copy around business outcomes and project inquiries.
- Changed the primary hero CTA to "درخواست پروژه".
- Removed the unused `ReactionProvider` from the root layout. This stops the old `/reaction` fetch from firing globally and avoids its CORS errors while the like/dislike UI is no longer part of the homepage.
- Added responsive light/dark glass-gradient styling in `app/globals.css`.

## Service positioning
1. WordPress / WooCommerce online stores.
2. Corporate and service websites.
3. Custom features and API development using React, Next.js, Node.js and Express.js.

The copy intentionally avoids invented client counts, conversion rates, guarantees or other unsupported claims.

## Follow-up recommendation
The next high-value improvement is a structured project inquiry form on `/contact-me` that stores leads in the shared PostgreSQL database and notifies the site owner through a configured channel.
