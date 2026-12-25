import * as React from "react";
import { Link } from "gatsby";
import { languages, localizePath, useLang } from "../i18n/languages";

const copy = {
  en: { label: "Language" },
  pt: { label: "Idioma" },
};

// Links to the same page in each language. `basePath` is the page's address
// without the language.
const LanguageToggle = ({ basePath, className = "" }) => {
  const current = useLang();

  return (
    <nav
      className={`language-toggle ${className}`}
      aria-label={copy[current].label}
    >
      {Object.entries(languages).map(([lang, { label, name, code }]) => (
        <Link
          key={lang}
          to={localizePath(basePath, lang)}
          lang={code}
          hrefLang={code}
          title={name}
          aria-label={name}
          aria-current={lang === current ? "true" : undefined}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
};

export default LanguageToggle;
