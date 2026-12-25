import * as React from "react";
import { StaticImage } from "gatsby-plugin-image";

// Tracklist for the About page. `lead` tracks are set larger. A track can also
// have `photos` (with a `credit`), a list of `credits`, and a `link`: use `to`
// for pages on this site and `href` for other sites.
//
// Text is written in English (`en`) and Portuguese (`pt`). The titles play on
// Talking Heads songs, so they stay in English on both.
const extrasData = [
  {
    side: "A",
    tracks: [
      {
        title: "This Must Be the Place (for Music)",
        lead: true,
        description: {
          en: (
            <>
              I play guitar and bass, and I'm taking singing lessons to round
              out the noise. The record collection runs from post-rock and
              shoegaze to Brazilian 70s psychedelia and metal classics. My
              prized possession is a German reissue of My Bloody Valentine's{" "}
              <cite>Loveless</cite>.
            </>
          ),
          pt: (
            <>
              Toco guitarra e baixo, e estou fazendo aula de canto para
              completar o barulho. A coleção de discos vai do post-rock e do
              shoegaze à psicodelia brasileira dos anos 70 e aos clássicos do
              metal. Meu maior xodó é uma reedição alemã de{" "}
              <cite>Loveless</cite>, do My Bloody Valentine.
            </>
          ),
        },
        photos: (lang) => [
          <StaticImage
            src="../assets/images/concerts/stela-2.jpg"
            alt={
              {
                en: "Sneakers and guitar pedals on stage at a Stela concert",
                pt: "Tênis e pedais de guitarra no palco em um show da Stela",
              }[lang]
            }
            width={900}
          />,
        ],
        credit: {
          en: "Stela at Banda de Casinha Floripa, 2026",
          pt: "Stela no Banda de Casinha Floripa, 2026",
        },
        link: {
          href: "https://www.last.fm/user/alexvickers",
          label: {
            en: "See what I'm playing on Last.fm",
            pt: "Veja o que ando ouvindo no Last.fm",
          },
        },
      },
      {
        title: "The Book(s) I Read",
        description: {
          en: (
            <>
              I'm studying English Language and Literature at the University of
              São Paulo, and preparing my bachelor's thesis on Radiohead's{" "}
              <cite>Hail to the Thief</cite>.
            </>
          ),
          pt: (
            <>
              Estudo Letras - Inglês na USP e estou preparando meu TCC sobre{" "}
              <cite>Hail to the Thief</cite>, do Radiohead.
            </>
          ),
        },
      },
      {
        title: "Speaking in Tongues",
        description: {
          en: "I speak English, Portuguese, Spanish, French and Italian, and I've dabbled in German and Dutch. And I teach English, which is my job now.",
          pt: "Falo inglês, português, espanhol, francês e italiano, e já me arrisquei no alemão e no holandês. E dou aula de inglês, que agora é o meu trabalho.",
        },
        link: {
          to: "/teaching/",
          label: { en: "See how I teach", pt: "Veja como são as aulas" },
        },
      },
      {
        title: "Found a Job (in Code)",
        lead: true,
        description: {
          en: "I spent over a decade as a frontend developer, building custom WordPress sites, headless CMS projects and design systems. I think of code as Lego blocks: reusable, fun and full of possibility.",
          pt: "Passei mais de dez anos como desenvolvedor front-end, criando sites WordPress sob medida, projetos com CMS headless e design systems. Para mim, código é que nem Lego: reutilizável, divertido e cheio de possibilidades.",
        },
        credits: ["React", "Next.js", "TypeScript", "WordPress", "PHP", "Sass"],
        link: {
          to: "/portfolio/",
          label: { en: "See my portfolio", pt: "Veja meu portfólio" },
        },
      },
    ],
  },
  {
    side: "B",
    tracks: [
      {
        title: "Take a Picture, Here's Your Receipt",
        lead: true,
        description: {
          en: "I'm rarely without a camera in hand. From São Paulo street corners to concert pits, photography is how I slow down and frame the chaos.",
          pt: "É raro eu estar sem uma câmera na mão. Das esquinas de São Paulo à grade dos shows, a fotografia é o meu jeito de desacelerar e enquadrar o caos.",
        },
        photos: (lang) => [
          <StaticImage
            src="../assets/images/concerts/firefriend-1.jpg"
            alt={
              {
                en: "Firefriend on stage, with a drummer and a guitarist",
                pt: "Firefriend no palco, com baterista e guitarrista",
              }[lang]
            }
            width={900}
          />,
          <StaticImage
            src="../assets/images/concerts/kadavar-2.jpg"
            alt={
              {
                en: "Kadavar's guitarist mid-song",
                pt: "Guitarrista do Kadavar no meio de uma música",
              }[lang]
            }
            width={600}
          />,
          <StaticImage
            src="../assets/images/concerts/pigs-3.jpg"
            alt={
              {
                en: "The singer of Pigs Pigs Pigs Pigs Pigs Pigs Pigs holding the microphone close",
                pt: "Vocalista do Pigs Pigs Pigs Pigs Pigs Pigs Pigs com o microfone colado na boca",
              }[lang]
            }
            width={600}
          />,
        ],
        credit: {
          en: "Firefriend, Kadavar and Pigs Pigs Pigs Pigs Pigs Pigs Pigs, 2026",
          pt: "Firefriend, Kadavar e Pigs Pigs Pigs Pigs Pigs Pigs Pigs, 2026",
        },
        link: {
          to: "/photography/",
          label: {
            en: "See my concert photos",
            pt: "Veja minhas fotos de shows",
          },
        },
      },
      {
        title: "Once in a Lifetime (Writing)",
        description: {
          en: (
            <>
              I review concerts for <cite>Under Floripa</cite>, an independent
              magazine about music and culture.
            </>
          ),
          pt: (
            <>
              Escrevo resenhas de shows para o <cite>Under Floripa</cite>, uma
              revista independente de música e cultura.
            </>
          ),
        },
        link: {
          href: "https://underfloripa.com.br/category/coberturas/",
          label: {
            en: "Read Under Floripa's concert coverage",
            pt: "Leia as coberturas de shows do Under Floripa",
          },
        },
      },
      {
        title: "Nothing But Flowers and Street Gaps",
        description: {
          en: "São Paulo is my playground and muse. I skate (when my knees allow it), hunt down the best street food, and photograph architecture and graffiti.",
          pt: "São Paulo é o meu playground e a minha musa. Ando de skate (quando os joelhos deixam), caço a melhor comida de rua e fotografo arquitetura e grafite.",
        },
      },
    ],
  },
];

export default extrasData;
