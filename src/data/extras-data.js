import * as React from "react";
import { StaticImage } from "gatsby-plugin-image";

// Tracklist for the About page. `lead` tracks are set larger. A track can also
// have `photos` (with a `credit`), a list of `credits`, and a `link`: use `to`
// for pages on this site and `href` for other sites.
const extrasData = [
  {
    side: "A",
    tracks: [
      {
        title: "This Must Be the Place (for Music)",
        lead: true,
        description: (
          <>
            I play guitar and bass, and I'm taking singing lessons to round out
            the noise. The record collection runs from post-rock and shoegaze to
            Brazilian 70s psychedelia and metal classics. My prized possession
            is a German reissue of My Bloody Valentine's <cite>Loveless</cite>.
          </>
        ),
        photos: [
          <StaticImage
            src="../assets/images/concerts/stela-2.jpg"
            alt="Sneakers and guitar pedals on stage at a Stela concert"
            width={900}
          />,
        ],
        credit: "Stela at Banda de Casinha Floripa, 2026",
        link: {
          href: "https://www.last.fm/user/alexvickers",
          label: "See what I'm playing on Last.fm",
        },
      },
      {
        title: "The Book(s) I Read",
        description: (
          <>
            I'm studying English Language and Literature at the University of
            São Paulo, and preparing my bachelor's thesis on Radiohead's{" "}
            <cite>Hail to the Thief</cite>.
          </>
        ),
      },
      {
        title: "Speaking in Tongues",
        description:
          "I speak English, Portuguese, Spanish, French and Italian, and I've dabbled in German and Dutch. I also teach English to fellow developers.",
        link: { to: "/teaching", label: "See how I teach" },
      },
      {
        title: "Found a Job (in Code)",
        lead: true,
        description:
          "I've been a frontend developer for over a decade, building custom WordPress sites, headless CMS projects and design systems. I think of code as Lego blocks: reusable, fun and full of possibility.",
        credits: ["React", "Next.js", "TypeScript", "WordPress", "PHP", "Sass"],
        link: { to: "/portfolio", label: "See my portfolio" },
      },
    ],
  },
  {
    side: "B",
    tracks: [
      {
        title: "Take a Picture, Here's Your Receipt",
        lead: true,
        description:
          "I'm rarely without a camera in hand. From São Paulo street corners to concert pits, photography is how I slow down and frame the chaos.",
        photos: [
          <StaticImage
            src="../assets/images/concerts/firefriend-1.jpg"
            alt="Firefriend on stage, with a drummer and a guitarist"
            width={900}
          />,
          <StaticImage
            src="../assets/images/concerts/kadavar-2.jpg"
            alt="Kadavar's guitarist mid-song"
            width={600}
          />,
          <StaticImage
            src="../assets/images/concerts/pigs-3.jpg"
            alt="The singer of Pigs Pigs Pigs Pigs Pigs Pigs Pigs holding the microphone close"
            width={600}
          />,
        ],
        credit:
          "Firefriend, Kadavar and Pigs Pigs Pigs Pigs Pigs Pigs Pigs, 2026",
        link: { to: "/photography", label: "See my concert photos" },
      },
      {
        title: "Once in a Lifetime (Writing)",
        description: (
          <>
            I review concerts for <cite>Under Floripa</cite>, an independent
            magazine about music and culture.
          </>
        ),
        link: {
          href: "https://underfloripa.com.br/category/coberturas/",
          label: "Read Under Floripa's concert coverage",
        },
      },
      {
        title: "Nothing But Flowers and Street Gaps",
        description:
          "São Paulo is my playground and muse. I skate (when my knees allow it), hunt down the best street food, and photograph architecture and graffiti.",
      },
    ],
  },
];

export default extrasData;
