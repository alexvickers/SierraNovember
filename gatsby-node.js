// Every file in src/pages/ is published twice: in English at its usual address
// and in Portuguese under /pt/. The page reads `lang` from its pageContext.
// The 404 is left alone, because Netlify serves one 404 file for the whole site.
exports.onCreatePage = ({ page, actions }) => {
  const { createPage, deletePage } = actions;

  if (page.context.lang || /^\/(404|dev-404-page)/.test(page.path)) return;

  deletePage(page);
  [
    { lang: "en", path: page.path },
    { lang: "pt", path: `/pt${page.path}` },
  ].forEach(({ lang, path }) => {
    createPage({
      ...page,
      path,
      context: { ...page.context, lang, basePath: page.path },
    });
  });
};
