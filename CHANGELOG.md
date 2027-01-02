# Changelog

Notable changes to [sierranovember.com.br](https://www.sierranovember.com.br), newest first.

The site is published on every merge into `main`, so changes are grouped by month instead of by release. Entries before December 2026 were reconstructed from the Git history. Routine dependency updates are left out. The version in `package.json` is noted where it changed; it has been 1.0.3 since May 2025.

## 2027-01

### Added

- Camera and lens in the concert photo captions.

### Changed

- New text and preview image for Driver Log in the portfolio.
- New profile photo, also shown in the Sierra November preview image in the portfolio.

### Fixed

- Dates of the May 11, 2025 show at Carioca Club and of Massarifest 2025 in the concert photo captions.

## 2026-12

### Added

- The whole site in Brazilian Portuguese, under `/pt/`, with an EN/PT toggle in the header.
- Teaching page about English lessons, with examples that get marked up with a pen. It is linked from the menu and the About page.
- WhatsApp button on the About page. Clicks on every WhatsApp button are counted in Google Analytics as `whatsapp_click`.
- Project documentation: a full README, this changelog and `CLAUDE.md`.
- Concert photos: Ludovic and Sefosse.
- Portfolio tags pick light or dark text based on their background color.

### Changed

- The homepage, menu and About page now lead with teaching, with web development as background. The tech icons are gone from the homepage.
- Redesigned the About page as a record sleeve, with a Side A and Side B tracklist, photos and links.
- Yellow buttons have slightly rounded corners.
- New text and screenshots for Sierra November and Under Floripa in the portfolio.
- Pinned Node 22.23.5 and npm 10.9.9 for Netlify builds.

### Fixed

- Portfolio tag colors.
- A wrong filename in the photo data.
- Missing picture in social link previews.
- Sitemap address, now `/sitemap-index.xml` as `robots.txt` says.
- Missing alt text on the concert photos and the homepage photo.
- Description of the 404 page.
- Fade-in animation of the portfolio tags.
- Invisible cards on the About page. Bootstrap's CSS variables were being lost during the build, which affected styles across the site.
- Homepage content cut off on small laptop screens, and sitting slightly to the right of the other pages.
- Oversized images on the Portfolio and Photography pages.
- Google Analytics counting the first page of each visit twice.

## 2026-11

### Added

- Driver Log in the portfolio.
- Concert photos: Adorável Clichê, Beach Fossils, Blonde Redhead, DIIV, Dry Cleaning, El Mató a un Policía Motorizado, Godspeed You! Black Emperor, Los Otros, Pedro the Lion and Wednesday.
- New phrases in the homepage headline, which now respects the reduced motion setting.

### Changed

- Upgraded to Node 22.
- Featured concert photos went from six to eight and are spread across the grid.
- Updated portfolio text and the Under Floripa screenshot.

### Fixed

- Homepage typing animation.
- Photo grid layout, and concert dates that could show the wrong day in some time zones.

## 2026-10

### Changed

- Trimmed the concert photo selection.

## 2026-08

### Added

- Concert photos: Bad Chairs, Boom Boom Kid and Left/Leaving.
- AVIF versions of concert photos.

### Changed

- Photos are identified by filename, so entries no longer need a slug.
- Updated Node to 20.20.2.

### Removed

- Unused Markdown plugins (`gatsby-transformer-remark` and `gatsby-remark-images`).

## 2026-07

### Added

- AnswerSuite Insights in the portfolio.
- Concert photos: Firefriend and Pigs Pigs Pigs Pigs Pigs Pigs Pigs.

## 2026-05

### Added

- Concert photos: Bane, Bike, Graveyard, Space Grease, Stick to Your Guns and Uttara.
- Google Analytics through `gtag.js`, configured with `GATSBY_GA_ID`.

### Changed

- Updated Node to 20.18.0.

### Removed

- The Google Tag Manager, offline, htaccess and Netlify Gatsby plugins.

### Fixed

- Build and deploy errors on Netlify.

## 2026-04

### Added

- Concert photos: Cachorro Grande and Matheus Torres.

### Changed

- Cleaned up the photo and portfolio images.

## 2026-03

### Added

- Concert photos: Centroleste Autopeças, Jonabug, Kadavar, Sorosoro and Stela.

## 2026-02

### Added

- Concert photos: Dave Hause, Frank Turner and Katacombs.

### Changed

- Updated Gatsby to 5.16.

## 2025-12

### Added

- Concert photos: Ema Stoned, Odair José and The Brian Jonestown Massacre.

## 2025-11

### Added

- Larger featured photos in the photo grid.
- Concert photos: Bad Canadians, Cyro Sampaio, Owen and Zagüaraz.

## 2025-10

### Added

- Concert photos: The Dead South.

## 2025-09

### Added

- Full-size photo view on the photography page.
- New sections on the About page.
- Concert photos: A Place to Bury Strangers, Bufo Borealis, Retrato + Oruã and Violeta de Outono.

### Changed

- Compressed the portfolio images.

### Removed

- Western Union Wallet App from the portfolio.

### Fixed

- Portfolio grid styling.

## 2025-08

### Changed

- Updated Node to 20 and added `gatsby-adapter-netlify`.

## 2025-06

### Added

- Photography page.
- Mobile menu.

### Changed

- Updated the About page.

### Removed

- Timeline from the About page.
- Flatbox from the portfolio.

## 2025-05

Versions 1.0.1, 1.0.2 and 1.0.3.

### Added

- Portfolio projects: Princeton Election Consortium, MIT Energy Initiative, HUE, Exame, Underfloripa, Sierra November, OSAC Annual Briefing, Western Union Wallet App and Flatbox.
- About page, with a timeline.
- Typewriter headline and icon hover effects on the homepage.
- Restyled 404 page with a Lottie animation.
- Page titles and social sharing tags for each page.

### Changed

- Replaced `react-helmet` with the Gatsby Head API.
- Replaced the Google Analytics plugin with Google Tag Manager.

### Fixed

- Mobile header and homepage overflow.

## 2025-04

Version 0.3.

### Added

- First version of the portfolio page.
- Netlify configuration.

### Changed

- Upgraded to Gatsby 5, React 18 and Bootstrap 5.3.
- Replaced Font Awesome packages with React Icons.

### Removed

- Unfinished résumé page.

## 2022

### Changed

- Upgraded to Gatsby 4.
- Adjusted the homepage icons for mobile.

## 2021

Version 0.2.1.

### Added

- More icons and links on the homepage.

### Changed

- Upgraded to Gatsby 3, React 17 and Bootstrap 5.

## 2019

Versions 0.1.0 and 0.1.1.

### Added

- New site built with Gatsby 2, Bootstrap 4 and Sass, replacing the 2018 version.
- Google Analytics, a photo, tech icons and SEO tags.

## 2018

### Added

- First version of the site. It is kept in the `old-website` branch.
