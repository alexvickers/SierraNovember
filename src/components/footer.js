import * as React from "react";
import { BsBootstrapFill } from "react-icons/bs";
import { SiNetlify, SiGatsby } from "react-icons/si";
import { useLang } from "../i18n/languages";

const copy = {
  en: {
    built: "Built with",
    and: "and",
    hosted: "hosted on",
    repository: "GitHub Repository",
  },
  pt: {
    built: "Feito com",
    and: "e",
    hosted: "hospedado na",
    repository: "Repositório no GitHub",
  },
};

const Footer = () => {
  const t = copy[useLang()];

  return (
    <footer className="text-right container py-3">
      <div className="row">
        <div className="col">
          © {new Date().getFullYear()}, {t.built}{" "}
          <a
            href="https://www.gatsbyjs.org"
            className="text-white text-decoration-none footer-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            <SiGatsby
              className="footer-icon"
              style={{
                color: "#663399",
                verticalAlign: "middle",
                fontSize: "1rem",
              }}
            />{" "}
            Gatsby
          </a>{" "}
          {t.and}{" "}
          <a
            href="https://getbootstrap.com"
            className="text-white text-decoration-none footer-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            <BsBootstrapFill
              style={{
                color: "#7952b3",
                verticalAlign: "middle",
                fontSize: "1rem",
              }}
              className="footer-icon"
            />{" "}
            Bootstrap
          </a>
          , {t.hosted}{" "}
          <a
            href="https://www.netlify.com/"
            className="text-white text-decoration-none footer-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            <SiNetlify
              style={{
                color: "#00C7B7",
                verticalAlign: "middle",
                fontSize: "1rem",
              }}
              className="footer-icon"
            />{" "}
            Netlify
          </a>
          <br />
          <small>
            <a
              href="https://github.com/alexvickers/SierraNovember"
              className="text-white"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.repository}
            </a>
          </small>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
