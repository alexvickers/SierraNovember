import * as React from "react";

// Renders the `text` of an example from src/data/teaching-data.js
const MarkedText = ({ text }) => (
  <>
    {text.map((part, index) => {
      if (typeof part === "string") return part;
      const { del, mark, ins } = part;

      return (
        <React.Fragment key={index}>
          {del ? <del>{del}</del> : <span className="underlined">{mark}</span>}
          {ins && (
            <>
              {" "}
              <ins>{ins}</ins>
            </>
          )}
        </React.Fragment>
      );
    })}
  </>
);

export default MarkedText;
