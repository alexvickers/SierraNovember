import * as React from "react";
import { FaWhatsapp } from "react-icons/fa";

// Country code, area code and number, digits only
const WHATSAPP_NUMBER = "5511946877612";

// Reports each click to Google Analytics as a `whatsapp_click` event.
// `placement` says which button it was, so give each one its own name.
const WhatsAppLink = ({ placement, children }) => {
  const trackClick = () => {
    if (typeof window.gtag === "function") {
      window.gtag("event", "whatsapp_click", { placement });
    }
  };

  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}`}
      className="pen-button"
      target="_blank"
      rel="noopener noreferrer"
      onClick={trackClick}
    >
      <FaWhatsapp aria-hidden="true" /> {children}
    </a>
  );
};

export default WhatsAppLink;
