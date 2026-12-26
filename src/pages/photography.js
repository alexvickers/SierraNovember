import React from "react";
import Layout from "../components/Layout";
import PhotoGrid from "../components/PhotoGrid";
import { SeoHead } from "../components/SEOHead";
import { useSiteMetadata } from "../hooks/useSiteMetadata";

const copy = {
  en: {
    pageTitle: "Louder Than Love | Live Gig Photography by Alexandre Aimbiré",
    intro:
      "A collection of raw moments, frozen mid-chaos. No filters. Just light, sweat, and noise.",
  },
  pt: {
    pageTitle: "Louder Than Love | Fotografia de shows por Alexandre Aimbiré",
    intro:
      "Uma coleção de momentos crus, congelados no meio do caos. Sem filtro. Só luz, suor e barulho.",
  },
};

const PhotographyPage = ({ pageContext: { lang, basePath } }) => {
  const { title: siteTitle } = useSiteMetadata();

  return (
    <Layout siteTitle={siteTitle} lang={lang} basePath={basePath}>
      <div className="photography-page container">
        <h1>Louder than Love</h1>
        <p>{copy[lang].intro}</p>
        <PhotoGrid />
      </div>
    </Layout>
  );
};

export default PhotographyPage;

export const Head = ({ pageContext: { lang, basePath } }) => (
  <SeoHead
    pageTitle={copy[lang].pageTitle}
    lang={lang}
    basePath={basePath}
    bodyClass="photography"
  />
);
