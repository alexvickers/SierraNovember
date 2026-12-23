import * as React from "react";
import Layout from "../components/Layout";
import ImageMe from "../components/ImageMe";
import MarkedText from "../components/MarkedText";
import TeachingExamples from "../components/TeachingExamples";
import { SeoHead } from "../components/SEOHead";
import { socialLinks } from "../components/socialLinks";
import { subjects } from "../data/teaching-data";
import { useSiteMetadata } from "../hooks/useSiteMetadata";

const CONTACTS = ["LinkedIn", "Instagram"];

const TeachingPage = () => {
  const { title: siteTitle } = useSiteMetadata();

  return (
    <Layout siteTitle={siteTitle}>
      <section className="container teaching-intro">
        <h1>
          <MarkedText
            text={["Learn English ", { del: "by the book", ins: "by ear" }]}
          />
        </h1>
        <p>
          I'm Alexandre, a developer who teaches English, one person at a time.
          There's no textbook. I make the lessons from your job, your taste and
          whatever is giving you trouble this week.
        </p>
        <a href="#say-hello" className="teaching-button">
          Ask me about lessons
        </a>
      </section>

      <TeachingExamples />

      <section className="container teaching-subjects">
        <h2 className="visually-hidden">What we can work on</h2>
        {subjects.map(({ title, description }) => (
          <div className="subject" key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        ))}
      </section>

      <section className="container teaching-me">
        <div className="snapshot">
          <ImageMe />
        </div>
        <div>
          <h2>I'm still a student too</h2>
          <p>
            I study English Language and Literature at the University of São
            Paulo. I also speak Portuguese, Spanish, French and Italian, and
            I've dabbled in German and Dutch, so I know how it feels to be funny
            in one language and very quiet in another.
          </p>
        </div>
      </section>

      <section className="container teaching-contact" id="say-hello">
        <h2>So, what would you bring?</h2>
        <p>
          Tell me what you do, what you're into and where English gets in your
          way. I'm on{" "}
          {socialLinks
            .filter(({ title }) => CONTACTS.includes(title))
            .map(({ title, url }, index) => (
              <React.Fragment key={title}>
                {index > 0 && " and "}
                <a href={url} target="_blank" rel="noopener noreferrer">
                  {title}
                </a>
              </React.Fragment>
            ))}
          .
        </p>
      </section>
    </Layout>
  );
};

export default TeachingPage;

export const Head = () => (
  <SeoHead
    pageTitle="English Lessons with Alexandre Aimbiré"
    pageDescription="One-to-one English lessons with no textbook, made from your job, your taste and whatever is giving you trouble this week."
    pageUrl={`https://www.sierranovember.com.br/teaching`}
    bodyClass="teaching"
  />
);
