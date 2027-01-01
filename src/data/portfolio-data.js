import * as React from "react";
import { StaticImage } from "gatsby-plugin-image";

// StaticImage reads its props at build time, so `src` and `width` have to be
// written out in each entry.

const portfolioData = [
  {
    title: "AnswerSuite Insights",
    description: {
      en: "AnswerSuite Insights is a corporate website for a biopharmaceutical market intelligence platform, built with Next.js as a static site while I was part of the development team at BoldSky, a digital studio within Syneos Health. The project emphasizes performance, SEO, and a clean, accessible user experience.",
      pt: "O AnswerSuite Insights é o site corporativo de uma plataforma de inteligência de mercado biofarmacêutico. É um site estático feito em Next.js, de quando eu fazia parte do time de desenvolvimento da BoldSky, estúdio digital da Syneos Health. O projeto prioriza desempenho, SEO e uma experiência limpa e acessível.",
    },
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
    description: {
      en: "A custom WordPress build for Princeton’s Election Consortium, ahead of the 2022 midterms. Designed to mimic the look and feel of a newspaper, but built as a lightweight single-page app — fast, responsive, and easy to navigate. This project was completed while I was working at Goodfolk Agency.",
      pt: "Um site WordPress sob medida para o Election Consortium de Princeton, feito antes das eleições legislativas americanas de 2022. O visual imita o de um jornal, mas por trás está uma single-page app leve: rápida, responsiva e fácil de navegar. Fiz este projeto quando trabalhava na Goodfolk Agency.",
    },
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
    description: {
      en: "A redesign of the MIT Energy Initiative’s website, focused on improving accessibility and usability. We prioritized intuitive navigation, mobile responsiveness, and compliance with WCAG 2.1 Level AA accessibility standards to ensure the site is inclusive for all users — from researchers to industry professionals. This project was completed while I was working at Goodfolk Agency.",
      pt: "Um redesign do site da MIT Energy Initiative, com foco em acessibilidade e usabilidade. Priorizamos a navegação intuitiva, a adaptação para celular e a conformidade com o nível AA das WCAG 2.1, para que o site seja inclusivo para todo mundo, de pesquisadores a profissionais do setor. Fiz este projeto quando trabalhava na Goodfolk Agency.",
    },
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
    description: {
      en: "A complete overhaul of the HUE website for the Fashion Institute of Technology. The focus was on creating a visually striking, user-friendly design that reflected the vibrant nature of the FIT community while ensuring accessibility and easy navigation for students, faculty, and visitors alike. This project was completed while I was working at Goodfolk Agency.",
      pt: "Uma reformulação completa do site da HUE para o Fashion Institute of Technology. O foco foi criar um design marcante e fácil de usar, que refletisse a energia da comunidade do FIT e garantisse acessibilidade e boa navegação para estudantes, professores e visitantes. Fiz este projeto quando trabalhava na Goodfolk Agency.",
    },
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
    description: {
      en: "The online home for the 2021 OSAC Annual Briefing — a key event hosted by the U.S. State Department for the global security community. Developed in WordPress with a focus on responsive design and subtle, polished animations to enhance user experience. This project was completed while I was working at Goodfolk Agency.",
      pt: "A casa on-line do OSAC Annual Briefing de 2021, um evento importante do Departamento de Estado dos EUA para a comunidade global de segurança. Desenvolvido em WordPress, com foco em design responsivo e animações sutis e bem-acabadas. Fiz este projeto quando trabalhava na Goodfolk Agency.",
    },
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
    description: {
      en: "A comprehensive redesign of Exame's digital platform, Brazil's leading business and finance news outlet. The project involved streamlining the user interface for improved navigation and readability, enhancing SEO performance, and optimizing ad placements to boost monetization—all while modernizing the site's visual identity. This was implemented as a headless site, leveraging a decoupled architecture for greater flexibility and performance.",
      pt: "Um redesign completo da plataforma digital da Exame, principal veículo de negócios e finanças do Brasil. O projeto simplificou a interface para melhorar a navegação e a leitura, reforçou o SEO e otimizou os espaços de anúncio para aumentar a receita, além de modernizar a identidade visual. Foi feito como um site headless, com arquitetura desacoplada para ganhar flexibilidade e desempenho.",
    },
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
    ],
  },
  {
    title: "Driver Log",
    description: {
      en: "Driver Log is a mobile-first PWA I built to see what rideshare driving really pays. I log shifts and expenses, and the dashboard shows net profit, net per hour, cost per km, and fuel economy. It's a static Next.js and TypeScript app in English and Brazilian Portuguese that works offline without an account, with optional cloud sync through Supabase. Built in collaboration with Claude, Anthropic's AI assistant; I made the product decisions, tested, and deployed it.",
      pt: "O Driver Log é um PWA mobile-first que criei para descobrir quanto dirigir por aplicativo realmente rende. Eu registro turnos e despesas, e o painel mostra lucro líquido, ganho líquido por hora, custo por km e consumo de combustível. É um app estático em Next.js e TypeScript, em inglês e português, que funciona off-line e sem conta, com sincronização opcional na nuvem pelo Supabase. Feito em colaboração com o Claude, o assistente de IA da Anthropic; eu tomei as decisões de produto, testei e publiquei.",
    },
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
    description: {
      en: "I designed and built Under Floripa, an independent music and culture website, with a custom WordPress theme and plugins. The latest redesign, done in collaboration with Claude, gave it a new look, album reviews you can filter by genre or sort by score, and a concert agenda you can browse by city or weekend. Behind the scenes, AI tools import events from ticketing sites, proofread to our house style and turn posts into Instagram carousels. I also lead content strategy and write reviews and features.",
      pt: "Projetei e desenvolvi o Under Floripa, um site independente de música e cultura, com tema e plugins WordPress próprios. A reformulação mais recente, feita em colaboração com o Claude, trouxe um visual novo, resenhas de discos que dá para filtrar por gênero ou ordenar por nota e uma agenda de shows por cidade ou fim de semana. Nos bastidores, ferramentas com IA importam eventos de sites de ingressos, revisam textos conforme o nosso manual de estilo e transformam posts em carrosséis para o Instagram. Também cuido da estratégia de conteúdo e escrevo resenhas e reportagens.",
    },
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
    description: {
      en: "My personal site, and the one you're looking at now. It started out as a developer portfolio. These days it leads with my English lessons, alongside my concert photos and an About page laid out like a record sleeve. It's a static Gatsby site in English and Brazilian Portuguese, with no CMS and no backend. The latest overhaul was done in collaboration with Claude, Anthropic's AI assistant.",
      pt: "Meu site pessoal, este que você está vendo agora. Ele começou como um portfólio de desenvolvedor. Hoje, o destaque são as minhas aulas de inglês, ao lado das minhas fotos de shows e de uma página Sobre mim com cara de capa de disco. É um site estático em Gatsby, em inglês e português, sem CMS e sem back-end. A reformulação mais recente foi feita em colaboração com o Claude, o assistente de IA da Anthropic.",
    },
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
    tags: [
      "gatsby",
      "react",
      "javascript",
      "bootstrap",
      "sass",
      "graphql",
      "netlify",
      "claude",
    ],
  },
];

export default portfolioData;
