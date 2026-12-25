import * as React from "react";
import Layout from "../components/Layout";
import ImageMe from "../components/ImageMe";
import MarkedText from "../components/MarkedText";
import TeachingExamples from "../components/TeachingExamples";
import WhatsAppLink from "../components/WhatsAppLink";
import { SeoHead } from "../components/SEOHead";
import { subjects } from "../data/teaching-data";
import { useSiteMetadata } from "../hooks/useSiteMetadata";

const copy = {
  en: {
    pageTitle: "English Lessons with Alexandre Aimbiré",
    pageDescription:
      "One-to-one English lessons with no textbook, made from your job, your taste and whatever is giving you trouble this week.",
    title: ["Learn English ", { del: "by the book", ins: "by ear" }],
    intro:
      "I'm Alexandre, and I teach English to one person at a time. There's no textbook. I make the lessons from your job, your taste and whatever is giving you trouble this week.",
    ask: "Ask me about lessons",
    subjects: "What we can work on",
    meTitle: "I'm still a student too",
    me: "I study English Language and Literature at the University of São Paulo. I also speak Portuguese, Spanish, French and Italian, and I've dabbled in German and Dutch, so I know how it feels to be funny in one language and very quiet in another.",
    contactTitle: "So, what would you bring?",
    contact:
      "Tell me what you do, what you're into and where English gets in your way. We'll take it from there.",
    message: "Message me on WhatsApp",
  },
  pt: {
    pageTitle: "Aulas de inglês com Alexandre Aimbiré",
    pageDescription:
      "Aulas particulares de inglês sem apostila, feitas a partir da sua profissão, do seu gosto e do que estiver te dando trabalho esta semana.",
    title: ["Aprenda inglês ", { del: "pela cartilha", ins: "de ouvido" }],
    intro:
      "Eu sou o Alexandre e dou aula de inglês para uma pessoa de cada vez. Não tem apostila. Eu monto as aulas a partir da sua profissão, do seu gosto e do que estiver te dando trabalho esta semana.",
    ask: "Pergunte sobre as aulas",
    subjects: "O que a gente pode trabalhar",
    meTitle: "Eu também ainda sou aluno",
    me: "Faço Letras - Inglês na USP. Além de português e inglês, falo espanhol, francês e italiano, e já me arrisquei no alemão e no holandês. Então eu sei como é ser engraçado em uma língua e ficar bem quietinho em outra.",
    contactTitle: "E aí, o que você traria?",
    contact:
      "Me conte o que você faz, do que você gosta e onde o inglês te atrapalha. A gente parte daí.",
    message: "Me chame no WhatsApp",
  },
};

const TeachingPage = ({ pageContext: { lang, basePath } }) => {
  const { title: siteTitle } = useSiteMetadata();
  const t = copy[lang];

  return (
    <Layout siteTitle={siteTitle} lang={lang} basePath={basePath}>
      <section className="container teaching-intro">
        <h1>
          <MarkedText text={t.title} />
        </h1>
        <p>{t.intro}</p>
        <WhatsAppLink placement="teaching_top">{t.ask}</WhatsAppLink>
      </section>

      <TeachingExamples />

      <section className="container teaching-subjects">
        <h2 className="visually-hidden">{t.subjects}</h2>
        {subjects[lang].map(({ title, description }) => (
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
          <h2>{t.meTitle}</h2>
          <p>{t.me}</p>
        </div>
      </section>

      <section className="container teaching-contact">
        <h2>{t.contactTitle}</h2>
        <p>{t.contact}</p>
        <WhatsAppLink placement="teaching_bottom">{t.message}</WhatsAppLink>
      </section>
    </Layout>
  );
};

export default TeachingPage;

export const Head = ({ pageContext: { lang, basePath } }) => (
  <SeoHead
    pageTitle={copy[lang].pageTitle}
    pageDescription={copy[lang].pageDescription}
    lang={lang}
    basePath={basePath}
    bodyClass="teaching"
  />
);
