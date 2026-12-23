import * as React from "react";
import { Link } from "gatsby";
import ImageMe from "../components/ImageMe";
import Layout from "../components/Layout";
import Age from "../components/age";
import { SeoHead } from "../components/SEOHead";
import HomeHeader from "../components/HomeHeader";
import { useSiteMetadata } from "../hooks/useSiteMetadata";

const IndexPage = () => {
  const { title: siteTitle } = useSiteMetadata();

  return (
    <Layout siteTitle={siteTitle}>
      <div className="container">
        <div className="row">
          <div className="col-8 col-md-4 col-lg-3 mx-auto">
            <div className="avatar my-4 my-xl-0">
              <ImageMe />
            </div>
          </div>
          <div className="col-md-8 col-lg-9">
            <h1>Call me Alex!</h1>
            <HomeHeader />
            <p>
              My name is <strong>Alexandre Aimbiré</strong>. I'm <Age /> years
              old and I hail from Florianópolis, a city known for its stunning
              beaches and the legendary tennis player Gustavo Kuerten. These
              days, I’m diving deep into English Language and Literature at the
              University of São Paulo, where I’m rediscovering my passion for
              language. I like to think of myself as a recovering Coca-Cola
              addict — but I still drink coffee by the bucketload.
            </p>
            <p>
              When I’m not buried in books, I play guitar and bass. Music has
              always been a big part of my life, and I collect vinyl records
              because, let’s face it, there’s nothing quite like the crackle of
              a record.
            </p>
            <p>
              I teach English to one person at a time, with no textbook in
              sight. I also spent over a decade building websites, so if your
              English mostly happens in standups and pull requests, I’ve been
              there. Some of that work is still in my{" "}
              <Link to="/portfolio" title="Portfolio" className="text-white">
                portfolio
              </Link>
              , and if you want to know what makes me tick, there's{" "}
              <Link to="/about" title="About Me" className="text-white">
                a page for that
              </Link>{" "}
              too.
            </p>
            <Link to="/teaching" className="pen-button">
              See how I teach
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default IndexPage;

export const Head = () => (
  <SeoHead
    pageTitle="Hello! I'm Alexandre Aimbiré — English Teacher & Vinyl Addict"
    pageUrl={`https://www.sierranovember.com.br`}
    bodyClass="index"
  />
);
