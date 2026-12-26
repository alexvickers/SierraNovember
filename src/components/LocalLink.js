import * as React from "react";
import { Link } from "gatsby";
import { localizePath, useLang } from "../i18n/languages";

// A link to another page of this site, in the language being read. Write `to`
// without the language, as in "/about/".
const LocalLink = ({ to, ...props }) => (
  <Link to={localizePath(to, useLang())} {...props} />
);

export default LocalLink;
