import * as React from "react";
import ImageMe from "./ImageMe";

const AboutIntro = () => {
  return (
    <section className="container about-intro">
      <div className="record">
        <div className="disc" aria-hidden="true" />
        <div className="sleeve">
          <ImageMe />
        </div>
      </div>
      <div>
        <h1 className="display-4 fw-bold">Hey, I'm Alexandre!</h1>
        <p className="lead mt-4">
          I'm a frontend developer with over a decade of experience turning
          design into fast, accessible, and expressive websites. I live at the
          crossroads of WordPress, headless builds with Next.js, and design
          systems that actually make sense.
        </p>
        <p>
          I’m also an English teacher, amateur musician, vinyl hoarder, and a
          writer/photographer for <cite>Under Floripa</cite>. I believe good
          code has rhythm, a killer sentence is like a well-placed guitar solo,
          and São Paulo is the most electrifying city on the planet. I like my
          interfaces like I like my records: clean, bold, and full of texture.
        </p>
      </div>
    </section>
  );
};

export default AboutIntro;
