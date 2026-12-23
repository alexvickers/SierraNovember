import * as React from "react";
import { Link } from "gatsby";
import extrasData from "../data/extras-data";

const TrackLink = ({ to, href, label }) =>
  to ? (
    <Link to={to} className="track-link">
      {label}
    </Link>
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
  const { title, description, lead, photos, credit, credits, link } = track;

  return (
    <li className={`track${lead ? " is-lead" : ""}`}>
      <span className="track-number" aria-hidden="true">
        {number}
      </span>
      <div className="track-body">
        <h4 className="track-title">{title}</h4>
        <p>{description}</p>
        {credits && <p className="track-credits">{credits.join(", ")}</p>}
        {photos && (
          <figure className="track-photos">
            <div className={photos.length > 1 ? "photo-set" : undefined}>
              {photos.map((photo, index) => (
                <React.Fragment key={index}>{photo}</React.Fragment>
              ))}
            </div>
            <figcaption>{credit}</figcaption>
          </figure>
        )}
        {link && <TrackLink {...link} />}
      </div>
    </li>
  );
};

const Extras = () => {
  return (
    <section className="container py-5">
      <h2 className="tracklist-title">Life During (Extra) Time</h2>
      <div className="tracklist">
        {extrasData.map(({ side, tracks }) => (
          <div className={`side side-${side.toLowerCase()}`} key={side}>
            <h3 className="side-title">Side {side}</h3>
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
