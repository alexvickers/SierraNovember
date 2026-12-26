import * as React from "react";

// `code` goes in the <html lang> attribute, and `prefix` in front of the
// address of every page. gatsby-node.js creates the pages.
export const languages = {
  en: {
    label: "EN",
    name: "English",
    code: "en",
    ogLocale: "en_US",
    prefix: "",
  },
  pt: {
    label: "PT",
    name: "Português",
    code: "pt-BR",
    ogLocale: "pt_BR",
    prefix: "/pt",
  },
};

export const DEFAULT_LANG = "en";

export const localizePath = (path, lang) => `${languages[lang].prefix}${path}`;

// Set by Layout, so components can ask for the language with useLang()
export const LangContext = React.createContext(DEFAULT_LANG);

export const useLang = () => React.useContext(LangContext);
