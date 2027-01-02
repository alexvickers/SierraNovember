# Sierra November

Personal website and portfolio of **Alexandre Aimbiré**, live at [www.sierranovember.com.br](https://www.sierranovember.com.br).

It is a static site built with [Gatsby](https://www.gatsbyjs.com/) and hosted on [Netlify](https://www.netlify.com/). There is no CMS: all text, projects and photos live in this repository.

## Pages

| Page           | What it is                                                      | Source                     |
| -------------- | --------------------------------------------------------------- | -------------------------- |
| `/`            | Introduction and animated headline                              | `src/pages/index.js`       |
| `/portfolio`   | Selected web projects                                           | `src/pages/portfolio.js`   |
| `/photography` | Concert photography, with a grid that reshuffles on every visit | `src/pages/photography.js` |
| `/teaching`    | English lessons, with example corrections                       | `src/pages/teaching.js`    |
| `/about`       | Longer bio and interests                                        | `src/pages/about.js`       |
| 404            | "Into the Void"                                                 | `src/pages/404.js`         |

Every page except the 404 is published in English at the address above and in Brazilian Portuguese under `/pt/`, such as `/pt/teaching/`. The EN/PT toggle in the header switches between them. `gatsby-node.js` creates both from the same page file.

## Tech stack

- Gatsby 5 and React 18, in plain JavaScript
- Bootstrap 5 and Sass for styling
- `gatsby-plugin-image` and Sharp for responsive images
- Framer Motion for the photo modal, Lottie for the 404 animation
- React Icons

## Getting started

You need Node 22 (the exact version is in `.nvmrc`) and npm.

```bash
git clone https://github.com/alexvickers/SierraNovember.git
cd SierraNovember
nvm use        # optional, if you use nvm
npm ci
npm run develop
```

The site runs at <http://localhost:8000>, and the GraphQL explorer at <http://localhost:8000/___graphql>.

The first production build takes several minutes because every photo is resized into several formats. Later builds reuse the results in `.cache/` and `public/`.

### Commands

| Command                            | What it does                                           |
| ---------------------------------- | ------------------------------------------------------ |
| `npm run develop` (or `npm start`) | Start the development server                           |
| `npm run build`                    | Build the production site into `public/`               |
| `npm run serve`                    | Serve the last build at <http://localhost:9000>        |
| `npm run format`                   | Format JS, JSON and Markdown files with Prettier       |
| `npx gatsby clean`                 | Delete `.cache/` and `public/` when a build misbehaves |

There are no automated tests. `npm test` is a placeholder that always fails.

### Environment variables

| Variable       | Required | Purpose                                                                    |
| -------------- | -------- | -------------------------------------------------------------------------- |
| `GATSBY_GA_ID` | No       | Google Analytics measurement ID. Without it, no analytics script is added. |

The variable is read at build time, so changing it requires a new build. `.env*` files are ignored by Git.

## Updating the content

### Edit text in both languages

The English and Portuguese versions of a text sit in the same file, under `en` and `pt`. Changing one does not change the other, so edit both:

```js
label: { en: "A record", pt: "Um disco" }
```

### Add a concert photo

1. Put the image in `src/assets/images/concerts/`.
2. Add an entry to `src/data/grid-data.js`:

   ```js
   {
     title: "Ludovic",
     image: "ludovic-1.jpg",
     location: "Desgosto",
     date: "2026-12-18",
     camera: "Canon EOS Rebel T3",
     lens: "50mm f/1.8"
   }
   ```

`image` must match the filename exactly, including upper and lower case, and be used only once. `date` is `YYYY-MM-DD`. `location`, `date`, `camera` and `lens` are optional, and the caption leaves out whatever is missing. Order does not matter.

### Add a portfolio project

1. Put a screenshot in `src/assets/images/portfolio/`.
2. In `src/data/portfolio-data.js`, copy an existing entry and point the `src` of its `StaticImage` at the new file. Each entry has `title`, `description`, `image`, `tags`, and optionally `link` and `github`. `description` is written in both languages. Projects appear in the order they are listed.
3. If you use a new tag, give it an icon and a color in `src/data/techstack-meta.js`. Unknown tags still work, but appear gray and without an icon.

### Edit everything else

| Content                          | File                             |
| -------------------------------- | -------------------------------- |
| Homepage text                    | `src/pages/index.js`             |
| Phrases in the animated headline | `src/components/HomeHeader.js`   |
| About introduction               | `src/components/AboutIntro.js`   |
| About cards                      | `src/data/extras-data.js`        |
| Teaching examples and subjects   | `src/data/teaching-data.js`      |
| Rest of the Teaching page        | `src/pages/teaching.js`          |
| Social links                     | `src/components/socialLinks.js`  |
| WhatsApp number                  | `src/components/WhatsAppLink.js` |
| Menu labels                      | `src/components/header.js`       |
| Site title, description and URL  | `gatsby-config.js`               |

## Project structure

```text
src/
├── assets/       Images and the 404 animation
├── components/   Shared React components
├── data/         Portfolio, photo, tag and About content
├── hooks/        Site metadata hook
├── i18n/         The two languages and their addresses
├── pages/        One file per page
└── styles/       Sass, split into components, pages and animations
static/           Files published as they are, such as the social sharing image
gatsby-config.js  Site metadata and plugins
gatsby-node.js    Publishes each page in both languages
gatsby-ssr.js     Adds the Google Analytics script
gatsby-browser.js Reports page changes to Google Analytics
netlify.toml      Netlify build settings
```

## Deployment

Netlify builds and publishes the `main` branch automatically, so **merging into `main` updates the live site**. Day-to-day work happens on `develop` and reaches `main` through a pull request.

Build settings are in `netlify.toml`. The Node version is set both there and in `.nvmrc`, so change the two together.

See [CHANGELOG.md](CHANGELOG.md) for the history of the site.
