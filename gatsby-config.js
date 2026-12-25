module.exports = {
  siteMetadata: {
    title: `Sierra November`,
    description: `Personal website and portfolio of Alexandre Aimbiré`,
    descriptionPt: `Site pessoal e portfólio de Alexandre Aimbiré`,
    author: `Alexandre Aimbiré`,
    siteUrl: `https://www.sierranovember.com.br`,
    image: `https://www.sierranovember.com.br/og-image.jpg`,
  },
  plugins: [
    {
      resolve: `gatsby-plugin-sass`,
      options: {
        // Without this, Sass starts the compiled CSS with a byte order mark. The
        // Google Fonts import is then moved above it, and the stray character
        // breaks the next rule: Bootstrap's :root block of CSS variables.
        sassOptions: { charset: false },
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `concertImages`,
        path: `${__dirname}/src/assets/images/concerts`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/assets/images`,
      },
    },
    `gatsby-plugin-image`,
    `gatsby-plugin-sharp`,
    `gatsby-transformer-sharp`,
    `gatsby-plugin-sitemap`,
    {
      resolve: `gatsby-plugin-robots-txt`,
      options: {
        policy: [{ userAgent: `*`, allow: `/` }],
      },
    },
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `Sierra November`,
        short_name: `sierra`,
        start_url: `/`,
        icon: `src/assets/images/sierra.svg`,
        background_color: `#1d1d1d`,
      },
    },
  ],
};
