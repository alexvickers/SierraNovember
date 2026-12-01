import * as React from "react";
import Layout from "../components/Layout";
import { SeoHead } from "../components/SEOHead";
import { Link } from "gatsby";
import portfolioData from "../data/portfolio-data";
import { tagMetaMap, customColors } from "../data/techstack-meta";
import { useSiteMetadata } from "../hooks/useSiteMetadata";

const cardStyle = {
  backgroundColor: "#f1f1f1",
  color: "#333",
  boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
};

const buttonStyle = {
  backgroundColor: "#333333",
  borderColor: "#333333",
  color: "#fff",
  hover: {
    backgroundColor: "#1f1f1f",
  },
};

const FALLBACK_BG = "#6c757d";

const textColorFor = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance > 0.2 ? "#1d1d1d" : "#ffffff";
};

const PortfolioPage = () => {
  const { title: siteTitle } = useSiteMetadata();

  return (
    <Layout siteTitle={siteTitle}>
      <div className="container py-3 py-lg-5">
        <h1 className="mb-3">Portfolio</h1>
        <p className="mb-4">
          Some of the stuff I’ve built over the years — WordPress sites, React
          apps, a few things in between. Mostly clean code, always made with
          care.
        </p>
        <div className="row gy-5">
          {portfolioData.map((project, index) => (
            <div className="col-12" key={index}>
              <div className="card h-100 flex-md-row" style={cardStyle}>
                <div className="col-lg-5 h-100">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="portfolio-image rounded-start object-fit-cover"
                  />
                </div>
                <div className="col-lg-7 d-flex flex-column p-4">
                  <div className="card-body d-flex flex-column h-100">
                    <h5 className="card-title">{project.title}</h5>
                    <p className="card-text">{project.description}</p>
                    <div className="mb-3 d-flex flex-wrap">
                      {project.tags.map((tag, i) => {
                        const meta = tagMetaMap[tag.toLowerCase()];
                        const bg = customColors[meta?.color] ?? FALLBACK_BG;

                        return (
                          <span
                            key={i}
                            className="tag me-2 mb-2 badge-fade-in"
                            style={{
                              "--tag-bg": bg,
                              "--tag-fg": textColorFor(bg),
                              "--animation-delay": `${i * 0.1}s`,
                            }}
                          >
                            {meta?.icon && (
                              <span className="me-1 d-inline-flex">
                                {meta.icon}
                              </span>
                            )}
                            {tag}
                          </span>
                        );
                      })}
                    </div>
                    <div className="mt-auto d-flex gap-2">
                      {project.link &&
                        (project.link.startsWith("http") ? (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn"
                            style={buttonStyle}
                          >
                            View Project
                          </a>
                        ) : (
                          <Link
                            to={project.link}
                            className="btn"
                            style={buttonStyle}
                          >
                            View Project
                          </Link>
                        ))}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn"
                          style={buttonStyle}
                        >
                          View on GitHub
                        </a>
                      )}
                    </div>{" "}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default PortfolioPage;

export const Head = () => (
  <SeoHead
    pageTitle="WordPress & React Projects | Developer Portfolio of Alexandre Aimbiré"
    pageUrl={`https://www.sierranovember.com.br/portfolio`}
    bodyClass="portfolio"
  />
);
