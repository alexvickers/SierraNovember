export const onRouteUpdate = ({ location, prevLocation }) => {
  // gatsby-ssr.js already counts the first page of the visit
  if (!prevLocation) return;

  if (typeof window.gtag === "function") {
    window.gtag("config", process.env.GATSBY_GA_ID, {
      page_path: location.pathname,
    });
  }
};
