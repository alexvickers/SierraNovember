import * as React from "react";
import { useSiteMetadata } from "../hooks/useSiteMetadata";
import { DEFAULT_LANG, languages, localizePath } from "../i18n/languages";

// `basePath` is the page's address without the language, as in "/about/". Leave
// it out for a page that has no version in the other language, like the 404.
export const SeoHead = ({
  pageTitle,
  pageDescription,
  lang = DEFAULT_LANG,
  bodyClass = "",
  basePath,
}) => {
  const { title, description, descriptionPt, author, image, siteUrl } =
    useSiteMetadata();
  const fullTitle = pageTitle ? `${pageTitle} | ${title}` : title;
  const metaDescription =
    pageDescription || (lang === "pt" ? descriptionPt : description);
  const urlFor = (code) => `${siteUrl}${localizePath(basePath, code)}`;

  return (
    <>
      <html lang={languages[lang].code} />
      <body className={bodyClass} />
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      {basePath && <meta property="og:url" content={urlFor(lang)} />}
      {basePath &&
        Object.entries(languages).map(([key, { code }]) => (
          <link key={key} rel="alternate" hrefLang={code} href={urlFor(key)} />
        ))}
      {basePath && (
        <link
          rel="alternate"
          hrefLang="x-default"
          href={urlFor(DEFAULT_LANG)}
        />
      )}
      <meta property="og:locale" content={languages[lang].ogLocale} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:creator" content={author} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={image} />
    </>
  );
};
