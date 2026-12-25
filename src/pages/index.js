import * as React from "react";
import ImageMe from "../components/ImageMe";
import Layout from "../components/Layout";
import LocalLink from "../components/LocalLink";
import Age from "../components/age";
import { SeoHead } from "../components/SEOHead";
import HomeHeader from "../components/HomeHeader";
import { useSiteMetadata } from "../hooks/useSiteMetadata";

const copy = {
  en: {
    pageTitle: "Hello! I'm Alexandre Aimbiré — English Teacher & Vinyl Addict",
    title: "Call me Alex!",
    text: (
      <>
        <p>
          My name is <strong>Alexandre Aimbiré</strong>. I'm <Age /> years old
          and I hail from Florianópolis, a city known for its stunning beaches
          and the legendary tennis player Gustavo Kuerten. These days, I’m
          diving deep into English Language and Literature at the University of
          São Paulo, where I’m rediscovering my passion for language. I like to
          think of myself as a recovering Coca-Cola addict — but I still drink
          coffee by the bucketload.
        </p>
        <p>
          When I’m not buried in books, I play guitar and bass. Music has always
          been a big part of my life, and I collect vinyl records because, let’s
          face it, there’s nothing quite like the crackle of a record.
        </p>
        <p>
          I teach English to one person at a time, with no textbook in sight. I
          also spent over a decade building websites, so if your English mostly
          happens in standups and pull requests, I’ve been there. Some of that
          work is still in my{" "}
          <LocalLink to="/portfolio/" title="Portfolio" className="text-white">
            portfolio
          </LocalLink>
          , and if you want to know what makes me tick, there's{" "}
          <LocalLink to="/about/" title="About Me" className="text-white">
            a page for that
          </LocalLink>{" "}
          too.
        </p>
      </>
    ),
    button: "See how I teach",
  },
  pt: {
    pageTitle:
      "Oi! Eu sou Alexandre Aimbiré — Professor de inglês e viciado em vinil",
    title: "Pode me chamar de Alex!",
    text: (
      <>
        <p>
          Meu nome é <strong>Alexandre Aimbiré</strong>. Tenho <Age /> anos e
          sou de Florianópolis, terra de praias lindas e do Guga. Hoje em dia
          estou mergulhado no curso de Letras - Inglês da USP, onde venho
          redescobrindo minha paixão pela linguagem. Gosto de pensar que sou um
          viciado em Coca-Cola em recuperação, mas café eu ainda tomo aos
          baldes.
        </p>
        <p>
          Quando não estou enterrado nos livros, toco guitarra e baixo. A música
          sempre foi uma parte enorme da minha vida, e coleciono vinil porque,
          convenhamos, nada se compara ao chiado de um disco.
        </p>
        <p>
          Dou aula de inglês para uma pessoa de cada vez, sem apostila por
          perto. Também passei mais de dez anos fazendo sites, então, se o seu
          inglês acontece principalmente em dailies e pull requests, eu sei bem
          como é. Parte desse trabalho ainda está no meu{" "}
          <LocalLink to="/portfolio/" title="Portfólio" className="text-white">
            portfólio
          </LocalLink>
          , e, se você quiser saber o que me move, também tem{" "}
          <LocalLink to="/about/" title="Sobre mim" className="text-white">
            uma página para isso
          </LocalLink>
          .
        </p>
      </>
    ),
    button: "Veja como são as aulas",
  },
};

const IndexPage = ({ pageContext: { lang, basePath } }) => {
  const { title: siteTitle } = useSiteMetadata();
  const t = copy[lang];

  return (
    <Layout siteTitle={siteTitle} lang={lang} basePath={basePath}>
      <div className="container">
        <div className="row">
          <div className="col-8 col-md-4 col-lg-3 mx-auto">
            <div className="avatar my-4 my-xl-0">
              <ImageMe />
            </div>
          </div>
          <div className="col-md-8 col-lg-9">
            <h1>{t.title}</h1>
            <HomeHeader />
            {t.text}
            <LocalLink to="/teaching/" className="pen-button">
              {t.button}
            </LocalLink>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default IndexPage;

export const Head = ({ pageContext: { lang, basePath } }) => (
  <SeoHead
    pageTitle={copy[lang].pageTitle}
    lang={lang}
    basePath={basePath}
    bodyClass="index"
  />
);
