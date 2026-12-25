import * as React from "react";
import { useState } from "react";
import {
  FaLaptopCode,
  FaRegAddressCard,
  FaCameraRetro,
  FaPen,
  FaBars,
} from "react-icons/fa";
import { PiMountainsFill } from "react-icons/pi";
import LocalLink from "./LocalLink";
import LanguageToggle from "./LanguageToggle";
import { useLang } from "../i18n/languages";
import { socialLinks } from "../components/socialLinks";
import PropTypes from "prop-types";

const copy = {
  en: {
    toggleMenu: "Toggle menu",
    teaching: "Teaching",
    photography: "Photography",
    portfolio: "Portfolio",
    about: "About Me",
  },
  pt: {
    toggleMenu: "Abrir ou fechar o menu",
    teaching: "Aulas",
    photography: "Fotografia",
    portfolio: "Portfólio",
    about: "Sobre mim",
  },
};

const Header = ({ siteTitle, basePath }) => {
  const t = copy[useLang()];
  const [menuOpen, setMenuOpen] = useState(false);

  const handleMouseEnter = (e, color) => {
    e.currentTarget.style.color = color;
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.color = "white";
  };

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  return (
    <header className="container py-4">
      <div className="row align-items-center">
        <div className="col-lg-1 col-6 d-flex align-items-center">
          <LocalLink to="/" title={siteTitle} className="logo text-white">
            <PiMountainsFill size={42} className="logo-icon" />
          </LocalLink>
        </div>

        <div className="d-lg-none col-6 d-flex justify-content-end align-items-center gap-4">
          <LanguageToggle basePath={basePath} />
          <button
            className="btn btn-link text-white p-0"
            onClick={toggleMenu}
            aria-label={t.toggleMenu}
          >
            <FaBars size={28} />
          </button>
        </div>

        <div className={`menu col-12 col-lg-6 ${menuOpen ? "open" : ""} `}>
          <ul className="d-lg-flex gap-3 p-0 mb-0 mt-3 mt-lg-0">
            <li>
              <LocalLink
                to="/teaching/"
                title={t.teaching}
                className="text-decoration-none d-flex align-items-center gap-2 text-white teaching-link"
              >
                <FaPen size={22} />
                {t.teaching}
              </LocalLink>
            </li>
            <li>
              <LocalLink
                to="/photography/"
                title={t.photography}
                className="text-decoration-none d-flex align-items-center gap-2 text-white photography-link"
              >
                <FaCameraRetro size={24} />
                {t.photography}
              </LocalLink>
            </li>
            <li>
              <LocalLink
                to="/portfolio/"
                title={t.portfolio}
                className="text-decoration-none d-flex align-items-center gap-2 text-white portfolio-link"
              >
                <FaLaptopCode size={24} />
                {t.portfolio}
              </LocalLink>
            </li>
            <li>
              <LocalLink
                to="/about/"
                title={t.about}
                className="text-decoration-none d-flex align-items-center gap-2 text-white about-link"
              >
                <FaRegAddressCard size={24} />
                {t.about}
              </LocalLink>
            </li>
          </ul>
        </div>

        <div className="col-lg-5 col-12 d-flex justify-content-lg-end justify-content-center mt-3 mt-lg-0 gap-3">
          {socialLinks.map(({ icon: Icon, url, title, color }, index) => (
            <a
              key={index}
              className="icon"
              href={url}
              target="_blank"
              title={title}
              rel="noopener noreferrer"
              onMouseEnter={(e) => handleMouseEnter(e, color)}
              onMouseLeave={handleMouseLeave}
              style={{
                color: "white",
                transition: "color 0.3s ease",
              }}
            >
              <Icon size={24} />
            </a>
          ))}
          <LanguageToggle
            basePath={basePath}
            className="d-none d-lg-flex ms-2"
          />
        </div>
      </div>
    </header>
  );
};

Header.propTypes = {
  siteTitle: PropTypes.string,
  basePath: PropTypes.string,
};

Header.defaultProps = {
  siteTitle: ``,
  basePath: `/`,
};

export default Header;
