# KEDT Layout Refinements

This update applies three layout-only refinements to the existing KEDT project.

## Changes

1. **Home — process cards**
   - The four "مراحل ساخت سایت" cards use equal grid tracks and stretch to the same height.
   - Wide desktop layouts show four cards in one row.
   - Tablet/laptop widths use two columns to keep cards readable.
   - Phone layouts use one full-width card per row.

2. **Home — portfolio cards**
   - Portfolio cards stretch evenly within their grid.
   - Technology tags use a consistent three-column layout and a reserved tag area, so the latest KEDT card's extra tags do not shift its title upward or downward relative to the other cards.
   - Description and visit link align more consistently.

3. **Contact — project types**
   - The project-type card no longer stretches to match the checklist card's height.
   - Reduced internal padding and added consistent spacing between project tags.
   - Tags wrap cleanly on narrow screens.

## Scope

- Only `Frontend/app/globals.css` was changed.
- No copy, images, project data, links, colors, or application behavior were intentionally changed.
- The previous responsive rules and all other project files are preserved.

## Validation

- CSS parsed successfully with PostCSS.
- ZIP archive integrity verified.
- A full Next.js production build was not run in this environment. Run `npm ci` and `npm run build` from `Frontend` before deployment.
