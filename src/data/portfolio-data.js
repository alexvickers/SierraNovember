import * as React from "react";
import { StaticImage } from "gatsby-plugin-image";

// StaticImage reads its props at build time, so `src` and `width` have to be
// written out in each entry.

const portfolioData = [
  {
    title: "AnswerSuite Insights",
    description:
      "AnswerSuite Insights is a corporate website for a biopharmaceutical market intelligence platform, built with Next.js as a static site while I was part of the development team at BoldSky, a digital studio within Syneos Health. The project emphasizes performance, SEO, and a clean, accessible user experience.",
    image: (
      <StaticImage
        src="../assets/images/portfolio/answersuite.png"
        alt="AnswerSuite Insights"
        width={700}
        loading="eager"
        className="portfolio-image rounded-start"
        objectPosition="center top"
      />
    ),
    link: "https://www.answersuiteinsights.com/",
    tags: ["nextjs", "javascript", "sass", "tailwind"],
  },
  {
    title: "Princeton Election Consortium",
    description:
      "A custom WordPress build for Princeton’s Election Consortium, ahead of the 2022 midterms. Designed to mimic the look and feel of a newspaper, but built as a lightweight single-page app — fast, responsive, and easy to navigate. This project was completed while I was working at Goodfolk Agency.",
    image: (
      <StaticImage
        src="../assets/images/portfolio/pec.png"
        alt="Princeton Election Consortium"
        width={700}
        className="portfolio-image rounded-start"
        objectPosition="center top"
      />
    ),
    link: "https://election.princeton.edu/",
    tags: ["wordpress", "php", "javascript", "jquery", "ajax", "postcss"],
  },
  {
    title: "MIT Energy Initiative",
    description:
      "A redesign of the MIT Energy Initiative’s website, focused on improving accessibility and usability. We prioritized intuitive navigation, mobile responsiveness, and compliance with WCAG 2.1 Level AA accessibility standards to ensure the site is inclusive for all users — from researchers to industry professionals. This project was completed while I was working at Goodfolk Agency.",
    image: (
      <StaticImage
        src="../assets/images/portfolio/mit.png"
        alt="MIT Energy Initiative"
        width={700}
        className="portfolio-image rounded-start"
        objectPosition="center top"
      />
    ),
    link: "https://energy.mit.edu/",
    tags: ["wordpress", "php", "javascript", "jquery", "postcss"],
  },
  {
    title: "HUE | The Magazine of FIT",
    description:
      "A complete overhaul of the HUE website for the Fashion Institute of Technology. The focus was on creating a visually striking, user-friendly design that reflected the vibrant nature of the FIT community while ensuring accessibility and easy navigation for students, faculty, and visitors alike. This project was completed while I was working at Goodfolk Agency.",
    image: (
      <StaticImage
        src="../assets/images/portfolio/hue.png"
        alt="HUE | The Magazine of FIT"
        width={700}
        className="portfolio-image rounded-start"
        objectPosition="center top"
      />
    ),
    link: "https://hue.fitnyc.edu/",
    tags: ["wordpress", "php", "javascript", "jquery", "sass"],
  },
  {
    title: "2021 OSAC Annual Briefing",
    description:
      "The online home for the 2021 OSAC Annual Briefing — a key event hosted by the U.S. State Department for the global security community. Developed in WordPress with a focus on responsive design and subtle, polished animations to enhance user experience. This project was completed while I was working at Goodfolk Agency.",
    image: (
      <StaticImage
        src="../assets/images/portfolio/osac.png"
        alt="2021 OSAC Annual Briefing"
        width={700}
        className="portfolio-image rounded-start"
        objectPosition="center top"
      />
    ),
    link: "https://web.archive.org/web/20220418023729/https://annualbriefing.osac.gov/",
    tags: ["wordpress", "php", "javascript", "jquery", "postcss"],
  },
  {
    title: "Exame",
    description:
      "A comprehensive redesign of Exame's digital platform, Brazil's leading business and finance news outlet. The project involved streamlining the user interface for improved navigation and readability, enhancing SEO performance, and optimizing ad placements to boost monetization—all while modernizing the site's visual identity. This was implemented as a headless site, leveraging a decoupled architecture for greater flexibility and performance.",
    image: (
      <StaticImage
        src="../assets/images/portfolio/exame.png"
        alt="Exame"
        width={700}
        className="portfolio-image rounded-start"
        objectPosition="center top"
      />
    ),
    link: "https://exame.com/",
    tags: [
      "nextjs",
      "react",
      "javascript",
      "wordpress",
      "php",
      "rest",
      "tailwind",
      "sass",
      "vercel"
    ],
  },
  {
    title: "Driver Log",
    description: "Driver Log is a mobile-first PWA I built to see what rideshare driving really pays. I log shifts and expenses, and the dashboard shows net profit, net per hour, and cost per km. It's a static Next.js and TypeScript app that works offline, with data stored locally in IndexedDB: no account, no backend. Built in collaboration with Claude, Anthropic's AI assistant; I made the product decisions, tested, and deployed it.",
    image: (
      <StaticImage
        src="../assets/images/portfolio/driver.png"
        alt="Driver Log"
        width={700}
        className="portfolio-image rounded-start"
        objectPosition="center top"
      />
    ),
    link: "https://driver-log-beta.vercel.app/",
    github: "https://github.com/alexvickers/driver-log",
    tags: ["nextjs", "react", "typescript", "pwa", "vercel", "claude"],
  },
  {
    title: "Under Floripa",
    description:
      "I designed and built Under Floripa, an independent music and culture website, with a custom WordPress theme and plugins. These include a concert agenda that uses AI to import events from ten ticketing sites, and an AI proofreader tuned to our house style. I also lead content strategy and maintenance, and write reviews and features.",
    image: (
      <StaticImage
        src="../assets/images/portfolio/underfloripa.png"
        alt="Under Floripa"
        width={700}
        className="portfolio-image rounded-start"
        objectPosition="center top"
      />
    ),
    link: "https://underfloripa.com.br/",
    github: "https://github.com/alexvickers/underfloripa",
    tags: ["wordpress", "javascript", "php", "rest", "sass", "claude"],
  },
  {
    title: "Sierra November",
    description:
      "This is my personal portfolio site where I show off my work as a frontend developer and designer. It’s a mix of everything I love to do—building clean, responsive, and user-friendly websites.",
    image: (
      <StaticImage
        src="../assets/images/portfolio/sierra.png"
        alt="Sierra November"
        width={700}
        className="portfolio-image rounded-start"
        objectPosition="center top"
      />
    ),
    github: "https://github.com/alexvickers/SierraNovember",
    tags: ["gatsby", "react", "javascript", "bootstrap", "sass", "graphql", "netlify", "claude"],
  },
];

export default portfolioData;
