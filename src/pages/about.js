import * as React from "react";
import Layout from "../components/Layout";
import AboutIntro from "../components/AboutIntro";
import Extras from "../components/Extras";
import AboutContact from "../components/AboutContact";
import { SeoHead } from "../components/SEOHead";
import { useSiteMetadata } from "../hooks/useSiteMetadata";

const copy = {
  en: { pageTitle: "Meet Alexandre Aimbiré | English Teacher & Guitar Nerd" },
  pt: {
    pageTitle:
      "Conheça Alexandre Aimbiré | Professor de inglês e nerd de guitarra",
  },
};

const AboutPage = ({ pageContext: { lang, basePath } }) => {
  const { title: siteTitle } = useSiteMetadata();

  return (
    <Layout siteTitle={siteTitle} lang={lang} basePath={basePath}>
      <AboutIntro />
      <Extras />
      <AboutContact />
    </Layout>
  );
};

export default AboutPage;

export const Head = ({ pageContext: { lang, basePath } }) => (
  <SeoHead
    pageTitle={copy[lang].pageTitle}
    lang={lang}
    basePath={basePath}
    bodyClass="about"
  />
);
