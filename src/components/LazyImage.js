import * as React from "react";
import { GatsbyImage } from "gatsby-plugin-image";

const LazyImage = ({ image, alt, onClick }) => {
  const [isVisible, setIsVisible] = React.useState(false);
  const ref = React.useRef();

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref}>
      {isVisible && (
        <GatsbyImage
          image={image}
          alt={alt}
          style={{ display: "block", cursor: "pointer" }}
          onClick={onClick}
        />
      )}
    </div>
  );
};

export default LazyImage;
