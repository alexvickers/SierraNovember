import "../styles/styles.scss";
import PropTypes from "prop-types";
import * as React from "react";
import Footer from "./footer";
import Header from "./header";
import { DEFAULT_LANG, LangContext } from "../i18n/languages";

const Layout = ({
  children,
  siteTitle,
  lang = DEFAULT_LANG,
  basePath = "/",
}) => {
  return (
    <LangContext.Provider value={lang}>
      <Header siteTitle={siteTitle} basePath={basePath} />
      <main>{children}</main>
      <Footer />
    </LangContext.Provider>
  );
};

Layout.propTypes = {
  children: PropTypes.node.isRequired,
  siteTitle: PropTypes.string.isRequired,
  lang: PropTypes.string,
  basePath: PropTypes.string,
};

export default Layout;
