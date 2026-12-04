# KEDT Frontend

Next.js App Router frontend for KEDT.

## Development

```bash
npm ci
npm run dev
```

## Production build

```bash
npm run build
npm run start
```

The homepage, About, Contact, and MDX blog routes use local content and are configured for static generation. The frontend does not require a live API/database connection to render these pages.

## Performance notes

- Static sections are Server Components where interaction is not needed.
- Mobile glass effects are simplified to reduce GPU compositing cost.
- Small local images are served directly rather than routed through the Next.js image optimizer.
- Below-the-fold sections use `content-visibility` to reduce initial paint work.
- The global toast runtime and unused reaction UI have been removed from the frontend bundle.
