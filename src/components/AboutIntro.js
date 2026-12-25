import * as React from "react";
import ImageMe from "./ImageMe";
import { useLang } from "../i18n/languages";

const copy = {
  en: {
    title: "Hey, I'm Alexandre!",
    lead: "I'm an English teacher. Before that, I spent over a decade as a frontend developer, turning design into fast, accessible, and expressive websites.",
    text: (
      <>
        I’m also an amateur musician, vinyl hoarder, and a writer/photographer
        for <cite>Under Floripa</cite>. I believe good code has rhythm, a killer
        sentence is like a well-placed guitar solo, and São Paulo is the most
        electrifying city on the planet. I like my interfaces like I like my
        records: clean, bold, and full of texture.
      </>
    ),
  },
  pt: {
    title: "Oi, eu sou o Alexandre!",
    lead: "Sou professor de inglês. Antes disso, passei mais de dez anos como desenvolvedor front-end, transformando design em sites rápidos, acessíveis e expressivos.",
    text: (
      <>
        Também sou músico amador, acumulo vinis, escrevo e fotografo para o{" "}
        <cite>Under Floripa</cite>. Acredito que código bom tem ritmo, que uma
        frase matadora é como um solo de guitarra na hora certa e que São Paulo
        é a cidade mais eletrizante do planeta. Gosto das minhas interfaces como
        gosto dos meus discos: limpas, ousadas e cheias de textura.
      </>
    ),
  },
};

const AboutIntro = () => {
  const t = copy[useLang()];

  return (
    <section className="container about-intro">
      <div className="record">
        <div className="disc" aria-hidden="true" />
        <div className="sleeve">
          <ImageMe />
        </div>
      </div>
      <div>
        <h1 className="display-4 fw-bold">{t.title}</h1>
        <p className="lead mt-4">{t.lead}</p>
        <p>{t.text}</p>
      </div>
    </section>
  );
};

export default AboutIntro;
