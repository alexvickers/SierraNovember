# CLAUDE.md

Personal website of Alexandre Aimbiré: a static Gatsby 5 / React 18 site in plain JavaScript, hosted on Netlify. No CMS, no backend, no TypeScript. `README.md` covers setup, commands and how to add content.

## Workflow

- Merging into `main` deploys to production. Work on a branch and open a pull request.
- There are no tests or linter. Verify a change with `npm run build`, then look at the page with `npm run serve`. `npm test` always fails by design.
- A cold build takes about 5 minutes because of image processing. Keep `.cache/` and `public/` between builds. Do not run `gatsby clean` unless a build looks stale.
- `npm run format` rewrites every JS, JSON and Markdown file, including `public/` and `.cache/`, and several source files are not currently formatted. Format only what you touched: `npx prettier --write <files>`.
- Add notable changes to the current month in `CHANGELOG.md`. Skip routine dependency bumps.

## Architecture

- Each page in `src/pages/` wraps its content in `Layout` and exports a `Head` that renders `SeoHead` with `pageTitle`, `pageUrl` and `bodyClass`. `pageDescription` is optional.
- `bodyClass` matters: page styles are scoped to it (`body.index`, `.portfolio`, `.about`, and `body.four` for the 404).
- Repeated content lives in `src/data/`, separate from the components that render it.
- Global styles start at `src/styles/styles.scss`, imported by `Layout`. It uses `@use`, not `@import`, for Sass files. New partials must be added there. `fog.scss` and `cursor.scss` are the exceptions, imported by their own components.
- Bootstrap is used for its CSS only. Its JavaScript is not loaded, so `data-bs-*` behavior does not work.

### Photo grid

`PhotoGrid.js` joins `src/data/grid-data.js` to the files in `src/assets/images/concerts/` by filename.

- A filename mismatch does not fail the build. The photo is skipped with a console warning, so check names and letter case. Netlify's filesystem is case-sensitive.
- `image` is also the React key, so it must be unique.
- The shuffle and the choice of featured photos run in `useEffect`, not during render. Keep randomness there, or server and client HTML will differ. `HomeHeader.js` follows the same rule.
- Only landscape or square photos can be featured.

## Gotchas

- Node is pinned in both `.nvmrc` and `netlify.toml`. Update them together.
- `GATSBY_GA_ID` is read at build time. Without it, analytics is silently left out.
- Gatsby copies files as they are only from a root `static/` folder, which does not exist yet. `src/static/` is not published.

## Known issues

Remove an item once it is fixed.

- `src/static/og-image.jpg` is not published, so the social sharing image in `gatsby-config.js` returns 404.
- `robots.txt` points to `/sitemap-index.xml`, but the sitemap is at `/sitemap.xml/sitemap-index.xml` because of the `output` option of `gatsby-plugin-sitemap`.
- Concert photos have no alt text: `PhotoGrid` passes `alt` to `LazyImage`, which reads `title`. `ImageMe` has no `alt` either.
- The 404 page passes `description` to `SeoHead`, which expects `pageDescription`, so its custom description is ignored.
- Portfolio tags do not fade in: the animation in `portfolio.scss` targets `.badge`, but the tags now use `.tag`.
