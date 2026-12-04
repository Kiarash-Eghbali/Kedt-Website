# KEDT Performance Optimization

## Goals
Improve mobile scrolling/rendering smoothness and reduce the work required before public pages can be displayed.

## Frontend changes

### Rendering and JavaScript
- Converted static homepage components (hero actions, service steps, portfolio cards, and skill groups) to Server Components where interaction was not needed.
- Converted the static learning timeline to a Server Component.
- Converted the shared header/footer presentation and navigation links to server-rendered components, keeping only the actual theme/menu controls interactive.
- Removed the globally mounted `ToastContainer` from the root layout.
- Removed the unused legacy like/dislike UI and its reaction context from the frontend. The active homepage already uses the project-services CTA section, so the browser no longer needs the unused reaction code.
- Removed unused frontend dependencies: `react-toastify`, `@react-icons/all-files`, and accidental `install` / `npm` dev dependencies. Updated the lockfile root and pruned unreferenced package entries.

### Static delivery
- Configured the homepage, About, Contact, Blog, and generated Blog article routes for static generation (`force-static`).
- The current frontend pages use local content and do not require a live API/database request to render.
- Removed the unused `NEXT_PUBLIC_API_URL` example from the frontend environment template.

### Images and fonts
- Small local logo, portfolio, and profile images are served directly rather than invoking the Next.js image optimization endpoint.
- Kept the Persian font preloaded, but stopped preloading the secondary Latin Poppins font to reduce critical initial font requests.

### GPU / CSS rendering
- Reduced desktop glass blur intensity.
- Disabled backdrop filters on mobile to avoid expensive GPU compositing on lower-powered devices.
- Removed large CSS blur filters from hero glow elements and replaced them with radial gradients.
- Disabled hover transforms/transitions on touch devices and stopped floating-card animation on mobile.
- Added `content-visibility: auto` to long below-the-fold sections to reduce initial paint work.

## Backend note
The separate `Backend/` Express + Neon project remains in the repository for the optional reaction API. The current frontend no longer calls it during initial page load, so a slow reaction API or database connection should not block the public pages.

## Validation performed
- TypeScript/TSX syntax parsing passed for 69 source files.
- CSS parsed successfully with PostCSS.
- Local import-path resolution passed across 69 source files.
- `package.json` and the package-lock root dependency lists match.
- Confirmed there are no active frontend references to `NEXT_PUBLIC_API_URL`, `/reaction`, `ReactionProvider`, or `react-toastify`.
- Confirmed the main public routes include the static-generation setting.

## Not completed in this environment
A full `npm ci` and `npm run build` could not be completed because package-registry access was unavailable from the working environment. Run the production build in the project environment before deployment:

```bash
cd Frontend
npm ci
npm run build
```

Do not treat this update as a measured Lighthouse/PageSpeed score improvement until it has been tested on the deployed site on both a mobile device and desktop.
