# Harsh Traders — recovered source package

This is a separate repaired copy of the source ZIP supplied for inspection. The original uploaded ZIP was left unchanged.

## What was restored
- `vite.config.ts` using the project's declared `@lovable.dev/vite-tanstack-config` wrapper.
- `src/server.ts` for the TanStack Start server entry configured above.
- `src/lib/site-data.ts`, `src/lib/photos.ts`, `src/lib/seo.ts`, `src/lib/utils.ts`.
- `src/lib/lovable-error-reporting.ts` local fallback.
- `src/lib/i18n/index.ts` and an empty Hindi dictionary fallback (`src/lib/i18n/hi.ts`).
- Existing logo and photographs are referenced from the currently published Harsh Traders Lovable URL because their binary files were not present in the ZIP.

## Important verification limits
- This recovery has not yet passed a full dependency install and production build in this environment.
- The public photo references depend on the Lovable-hosted site and should be downloaded into the repository before moving the site permanently to another host.
- The published site's claims about 50+ brands, 2,000+ SKUs, 25 years and 12+ districts have been copied into the project data because they are shown on the live site; the business owner should confirm these before final submission.
- The original route files, UI components and styles were retained. The generated TanStack route tree is expected to be produced by the configured router plugin during install/build.

## Local run
Use Node.js 20 or later, then:

```sh
npm install
npm run dev
```

Production build:

```sh
npm run build
```

Do not treat this package as fully tested until the install and production build complete without errors and each navigation route is checked on desktop and mobile.
