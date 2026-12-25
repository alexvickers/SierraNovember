import * as React from "react";
import WhatsAppLink from "./WhatsAppLink";
import { socialLinks } from "./socialLinks";
import { useLang } from "../i18n/languages";

const CONTACTS = ["LinkedIn", "Instagram"];

const copy = {
  en: {
    title: "Say hello",
    before: "Got a project, a gig or a record I should hear? Find me on",
    or: "or",
    after: "If it's about English lessons, WhatsApp is the quickest way.",
    message: "Message me on WhatsApp",
  },
  pt: {
    title: "Dê um alô",
    before:
      "Tem um projeto, um show ou um disco que eu deveria ouvir? Me ache no",
    or: "ou no",
    after: "Se for sobre aulas de inglês, o WhatsApp é o caminho mais rápido.",
    message: "Me chame no WhatsApp",
  },
};

const AboutContact = () => {
  const t = copy[useLang()];

  return (
    <section className="container about-contact">
      <h2>{t.title}</h2>
      <p>
        {t.before}{" "}
        {socialLinks
          .filter(({ title }) => CONTACTS.includes(title))
          .map(({ title, url }, index) => (
            <React.Fragment key={title}>
              {index > 0 && ` ${t.or} `}
              <a href={url} target="_blank" rel="noopener noreferrer">
                {title}
              </a>
            </React.Fragment>
          ))}
        . {t.after}
      </p>
      <WhatsAppLink placement="about">{t.message}</WhatsAppLink>
    </section>
  );
};

export default AboutContact;
