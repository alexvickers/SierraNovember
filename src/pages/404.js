import * as React from "react";
import { SeoHead } from "../components/SEOHead";
import Layout from "../components/Layout";
import LocalLink from "../components/LocalLink";
import FogOverlay from "../components/FogOverlay";
import Lottie from "lottie-react";
import lostAnimation from "../assets/lottie/404.json";
import { DEFAULT_LANG } from "../i18n/languages";
import { useSiteMetadata } from "../hooks/useSiteMetadata";

const copy = {
  en: {
    pageTitle: "0–3–5... 0–6–5–3 — You’ve Gone Into the Void (404)",
    pageDescription:
      "Lost in the endless void, where cities die and silence screams. This page is no more.",
    lost: "The cities are dead. The silence screams. This page was consumed by the void.",
    follow: "Follow the",
    home: "trail of riffs back home",
  },
  pt: {
    pageTitle: "0–3–5... 0–6–5–3 — Você caiu no vazio (404)",
    pageDescription:
      "Perdida no vazio sem fim, onde as cidades morrem e o silêncio grita. Esta página já era.",
    lost: "As cidades estão mortas. O silêncio grita. Esta página foi engolida pelo vazio.",
    follow: "Siga a",
    home: "trilha de riffs de volta para casa",
  },
};

// One 404 file serves the whole site, so the language comes from the address
// the visitor tried to open.
const langFromPath = (pathname) =>
  /^\/pt(\/|$)/.test(pathname) ? "pt" : DEFAULT_LANG;

const NotFoundPage = () => {
  const { title: siteTitle } = useSiteMetadata();
  const [lang, setLang] = React.useState(DEFAULT_LANG);
  const t = copy[lang];

  React.useEffect(() => {
    setLang(langFromPath(window.location.pathname));
  }, []);

  return (
    <Layout siteTitle={siteTitle} lang={lang}>
      <FogOverlay />
      <div className="container text-center py-5 position-relative">
        <h1 className="display-4 fw-bold">Into the Void</h1>
        <Lottie
          animationData={lostAnimation}
          loop={true}
          style={{ maxWidth: "500px", margin: "auto" }}
        />
        <p className="mt-4">{t.lost}</p>
        <p>
          {t.follow}{" "}
          <LocalLink className="text-white text-decoration-underline" to="/">
            {t.home}
          </LocalLink>
          .
        </p>
      </div>
    </Layout>
  );
};

export default NotFoundPage;

export const Head = ({ location }) => {
  const lang = langFromPath(location.pathname);

  return (
    <SeoHead
      pageTitle={copy[lang].pageTitle}
      pageDescription={copy[lang].pageDescription}
      lang={lang}
      bodyClass="four"
    />
  );
};
