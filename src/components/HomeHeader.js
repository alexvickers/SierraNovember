import React, { useEffect, useState } from "react";
import MarkedText from "./MarkedText";
import { useLang } from "../i18n/languages";
import "../styles/animations/cursor.scss";

// In English the phrase goes before "São Paulo", and in Portuguese after it.
const jungleAlternatives = {
  en: [
    "the concrete jungle of",
    "the city with no horizon,",
    "the urban sprawl of",
    "Brazil's locomotive,",
    "a cultural melting pot,",
    "the place with the best pizza in the world,",
    "the biggest city in the Southern Hemisphere,",
    "the home of Anthony Bourdain's favorite sandwich,",
    "a place where anything can happen,",
    "the birthplace of Ayrton Senna,",
    "the Land of the Garoa,",
    "a city with better traffic than LA,",
    "the greatest city in the world,",
    "the land of pastel and sugarcane juice at the Sunday feira,",
    "the birthplace of Brazilian modernism,",
    "the home of the largest Japanese community outside of Japan,",
    "the city Racionais MC's put on the map,",
    "a city with a concert every night,",
    "a city where distance is measured in time,",
    "a city where four seasons can happen in one day,",
    "one of the world's busiest helicopter cities,",
    "the home of Interlagos and the Brazilian Grand Prix,",
  ],
  pt: [
    ", a selva de pedra",
    ", a cidade sem horizonte",
    ", a locomotiva do Brasil",
    ", onde o mundo inteiro se mistura",
    ", onde se come a melhor pizza do mundo",
    ", a maior cidade do Hemisfério Sul",
    ", a casa do sanduíche favorito do Anthony Bourdain",
    ", onde tudo pode acontecer",
    ", a cidade natal do Ayrton Senna",
    ", a terra da garoa",
    ", onde o trânsito é melhor que o de Los Angeles",
    ", a melhor cidade do mundo",
    ", a terra do pastel com caldo de cana na feira de domingo",
    ", o berço do modernismo brasileiro",
    ", a casa da maior comunidade japonesa fora do Japão",
    ", a cidade que os Racionais MC's colocaram no mapa",
    ", onde tem show toda noite",
    ", onde a distância se mede em tempo",
    ", onde cabem quatro estações em um dia só",
    ", uma das cidades com mais helicópteros no mundo",
    ", a casa de Interlagos e do GP do Brasil",
  ],
};

const job = {
  en: { del: "Frontend Developer", ins: "English teacher" },
  pt: { del: "Desenvolvedor Front-end", ins: "Professor de inglês" },
};

const PHRASE_COUNT = 4;
const TYPING_MS = 60;
const DELETING_MS = 40;
const PAUSE_MS = 1000;
const CURSOR_LINGER_MS = null;

const getRandomPhrases = (lang, count) => {
  const pool = [...jungleAlternatives[lang]];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
};

const HomeHeader = () => {
  const lang = useLang();
  const [phrase, setPhrase] = useState("");
  const [typed, setTyped] = useState(0);
  const [typing, setTyping] = useState(false);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const phrases = getRandomPhrases(lang, PHRASE_COUNT);
    const last = phrases.length - 1;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhrase(phrases[last]);
      setTyped(phrases[last].length);
      setShowCursor(false);
      return;
    }

    const timers = [];
    const later = (fn, ms) => {
      timers.push(setTimeout(fn, ms));
    };

    const finish = () => {
      if (CURSOR_LINGER_MS != null) {
        later(() => setShowCursor(false), CURSOR_LINGER_MS);
      }
    };

    const typeIn = (i, n) => {
      const text = phrases[i];
      setPhrase(text);
      setTyped(n);
      setTyping(n < text.length);
      if (n < text.length) return later(() => typeIn(i, n + 1), TYPING_MS);
      if (i === last) return finish(); // last phrase stays, no delete
      later(() => deleteOut(i, n), PAUSE_MS);
    };

    const deleteOut = (i, n) => {
      setTyped(n);
      setTyping(n > 0);
      if (n > 0) return later(() => deleteOut(i, n - 1), DELETING_MS);
      later(() => typeIn(i + 1, 0), 350);
    };

    later(() => typeIn(0, 0), 600);

    return () => timers.forEach(clearTimeout);
  }, [lang]);

  const typedPhrase = (
    <span aria-hidden="true">
      {phrase.slice(0, typed)}
      {showCursor && (
        <span className={`type-cursor${typing ? " is-typing" : ""}`} />
      )}
    </span>
  );

  return (
    <h2 className="mb-4">
      <MarkedText text={[job[lang]]} />{" "}
      {lang === "pt" ? (
        <>em São&nbsp;Paulo{typedPhrase}</>
      ) : (
        <>living in {typedPhrase} São&nbsp;Paulo, Brazil.</>
      )}
    </h2>
  );
};

export default HomeHeader;
