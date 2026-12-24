import * as React from "react";
import WhatsAppLink from "./WhatsAppLink";
import { socialLinks } from "./socialLinks";

const CONTACTS = ["LinkedIn", "Instagram"];

const AboutContact = () => {
  return (
    <section className="container about-contact">
      <h2>Say hello</h2>
      <p>
        Got a project, a gig or a record I should hear? Find me on{" "}
        {socialLinks
          .filter(({ title }) => CONTACTS.includes(title))
          .map(({ title, url }, index) => (
            <React.Fragment key={title}>
              {index > 0 && " or "}
              <a href={url} target="_blank" rel="noopener noreferrer">
                {title}
              </a>
            </React.Fragment>
          ))}
        . If it's about English lessons, WhatsApp is the quickest way.
      </p>
      <WhatsAppLink placement="about">Message me on WhatsApp</WhatsAppLink>
    </section>
  );
};

export default AboutContact;
