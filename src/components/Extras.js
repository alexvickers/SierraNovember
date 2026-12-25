import * as React from "react";
import LocalLink from "./LocalLink";
import extrasData from "../data/extras-data";
import { useLang } from "../i18n/languages";

const copy = {
  en: { side: "Side" },
  pt: { side: "Lado" },
};

const TrackLink = ({ to, href, label }) =>
  to ? (
    <LocalLink to={to} className="track-link">
      {label}
    </LocalLink>
  ) : (
    <a
      href={href}
      className="track-link"
      target="_blank"
      rel="noopener noreferrer"
    >
      {label}
    </a>
  );

const Track = ({ number, track }) => {
  const lang = useLang();
  const { title, description, lead, credit, credits, link } = track;
  const photos = track.photos?.(lang);

  return (
    <li className={`track${lead ? " is-lead" : ""}`}>
      <span className="track-number" aria-hidden="true">
        {number}
      </span>
      <div className="track-body">
        <h4 className="track-title">{title}</h4>
        <p>{description[lang]}</p>
        {credits && <p className="track-credits">{credits.join(", ")}</p>}
        {photos && (
          <figure className="track-photos">
            <div className={photos.length > 1 ? "photo-set" : undefined}>
              {photos.map((photo, index) => (
                <React.Fragment key={index}>{photo}</React.Fragment>
              ))}
            </div>
            <figcaption>{credit[lang]}</figcaption>
          </figure>
        )}
        {link && <TrackLink {...link} label={link.label[lang]} />}
      </div>
    </li>
  );
};

const Extras = () => {
  const t = copy[useLang()];

  return (
    <section className="container py-5">
      <h2 className="tracklist-title">Life During (Extra) Time</h2>
      <div className="tracklist">
        {extrasData.map(({ side, tracks }) => (
          <div className={`side side-${side.toLowerCase()}`} key={side}>
            <h3 className="side-title">
              {t.side} {side}
            </h3>
            <ol className="tracks">
              {tracks.map((track, index) => (
                <Track
                  key={track.title}
                  number={`${side}${index + 1}`}
                  track={track}
                />
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Extras;
