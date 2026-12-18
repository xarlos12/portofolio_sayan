# Sayan Bhuiya’s portfolio

Vite renders React and TypeScript to static HTML with Tailwind CSS at build time. Links and the PDF download work without browser JavaScript.

## Run locally

Use Node 24 and npm. The lockfile was tested on Linux x64 with glibc. If npm reports a missing native binding on another platform, run `npm install` with registry access to resolve that platform’s optional packages.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Run `npm run build` to type-check and generate `dist/`, then `npm run preview` to serve the production build locally.

## Edit

- Edit the profile, links, projects, experience, skills and education in [src/data/portfolio.ts](src/data/portfolio.ts). The page title and description use the name and introduction. Edit the visible hero introduction in src/App.tsx.
- The layout lives in [src/App.tsx](src/App.tsx) and [Projects.tsx](src/components/Projects.tsx). Theme and spacing rules live in [src/index.css](src/index.css).
- The social preview PNG, favicon and résumé are separate static assets. Replace them in `public/` when needed. Review the PDF text, metadata and links for private information before replacing it. Keep the original résumé out of version control and deployment.
- Inter is self-hosted under the [SIL Open Font License](public/fonts/OFL.txt).

## Deploy to Vercel

1. Commit the source and lockfile to a Git repository. Check that only the sanitized PDF in `public/` is tracked. Push to your Git provider.
2. In Vercel, select Add New Project and import the repository.
3. Choose Vite, Node 24, install command `npm ci`, build command `npm run build` and output directory `dist`.
4. For a custom domain, set `SITE_URL` to its full HTTPS origin without a trailing slash. Otherwise the build uses Vercel’s production or deployment hostname for Open Graph URLs.
5. Deploy. Verify the social preview, download the résumé and check the contact and project links.

## Remaining TODOs

- Add repository URLs for Destiny and DPI Engine and a chatbot demo URL if available.
- Check the live demos and external links with network access.
- Check the site in a browser at 360, 390, 768 and 1440 px, in both themes. Tab through all links and verify focus, wrapping and download behavior.
- Run Lighthouse on the production build in mobile and desktop modes. Target at least 95 for performance, accessibility, best practices and SEO.

The sandbox permitted a clean offline install, production build, Vite middleware checks and font-width measurements. It blocked binding the dev server port and launching the installed browser. No Lighthouse scores were collected.
