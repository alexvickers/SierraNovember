import { graphql, useStaticQuery } from "gatsby";

export const useSiteMetadata = () => {
  const { site } = useStaticQuery(graphql`
    query {
      site {
        siteMetadata {
          title
          description
          descriptionPt
          author
          image
          siteUrl
        }
      }
    }
  `);
  return site.siteMetadata;
};
