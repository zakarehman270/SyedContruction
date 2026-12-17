import React from "react";
import { Link } from "react-router-dom";
import { contact, mapsLink, services, whatsappLink } from "../Data";
import { bookingLink } from "../utils/useQuery";
import { ChatIcon } from "./Icons";

const Footer = () => (
  <>
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-col">
          <Link to="/" className="footer-logo" aria-label={`${contact.businessName} home`}>
            <img src="/assets/icons/logo.png" alt={contact.businessName} width="159" height="38" />
          </Link>
          <p className="footer-about">
            Carpentry, electrical, plumbing and handyman services for homes and offices across{" "}
            {contact.city}.
          </p>
        </div>

        <div className="footer-col">
          <h3>Services</h3>
          {services.map((service) => (
            <Link key={service.id} to={`/service-details?${service.id}`}>
              {service.title}
            </Link>
          ))}
          <Link to="/service-details?5">Electrical maintenance</Link>
        </div>

        <div className="footer-col">
          <h3>Company</h3>
          <Link to="/about-us">About us</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/contact-us">Contact us</Link>
          <Link to="/term-condition">Terms &amp; conditions</Link>
        </div>

        <div className="footer-col">
          <h3>Get in touch</h3>
          <a className="footer-strong" href={`tel:${contact.phoneTel}`}>
            {contact.phoneDisplay}
          </a>
          <a className="break-all" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
          <a href={mapsLink} target="_blank" rel="noopener noreferrer">
            {contact.address}
          </a>
        </div>
      </div>
      <div className="container">
        <div className="footer-bottom">
          © {new Date().getFullYear()} {contact.businessName}. All rights reserved.
        </div>
      </div>
    </footer>

    {/* Phone: quick actions always at the bottom of the screen */}
    <div className="mobile-bar">
      <a className="btn btn-outline" href={`tel:${contact.phoneTel}`}>
        Call
      </a>
      <a className="btn btn-whatsapp" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
        WhatsApp
      </a>
      <Link className="btn btn-primary" to={bookingLink()}>
        Book now
      </Link>
    </div>

    {/* Desktop: floating WhatsApp button */}
    <a
      className="wa-float"
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with us on WhatsApp, ${contact.phoneDisplay}`}
    >
      <ChatIcon size={28} />
    </a>
  </>
);

export default Footer;
