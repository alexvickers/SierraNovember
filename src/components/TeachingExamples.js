import * as React from "react";
import { useState } from "react";
import MarkedText from "./MarkedText";
import { examples } from "../data/teaching-data";
import { useLang } from "../i18n/languages";

const copy = {
  en: {
    title: "Bring something. We'll start there.",
    pick: "Pick an example",
  },
  pt: {
    title: "Traga alguma coisa. A gente começa por ela.",
    pick: "Escolha um exemplo",
  },
};

const TeachingExamples = () => {
  const lang = useLang();
  const t = copy[lang];
  const [current, setCurrent] = useState(examples[0]);
  // The first example is already marked when the page loads. The pen only moves
  // once somebody picks one.
  const [picked, setPicked] = useState(false);

  const pick = (example) => {
    setCurrent(example);
    setPicked(true);
  };

  return (
    <section className="container teaching-examples">
      <h2>{t.title}</h2>
      <div className="picker" role="group" aria-label={t.pick}>
        {examples.map((example) => (
          <button
            key={example.id}
            type="button"
            aria-pressed={example.id === current.id}
            onClick={() => pick(example)}
          >
            {example.label[lang]}
          </button>
        ))}
      </div>
      <div className="sheet" aria-live="polite">
        <div key={current.id} className={picked ? "is-writing" : undefined}>
          <p className="sheet-text" lang="en">
            <MarkedText text={current.text} />
          </p>
          <p className="sheet-note">{current.note[lang]}</p>
        </div>
      </div>
    </section>
  );
};

export default TeachingExamples;
