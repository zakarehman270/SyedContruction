import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { contact, getSubServices, services } from "../Data";
import { bookingLink } from "../utils/useQuery";
import { ChevronDownIcon, CloseIcon, MenuIcon, PhoneIcon, PinIcon } from "./Icons";

const navItems = [
  { to: "/blog", label: "Blog" },
  { to: "/about-us", label: "About" },
  { to: "/contact-us", label: "Contact" },
];

const serviceRoutes = ["/service-details", "/deep-service-details"];

const Header = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerServicesOpen, setDrawerServicesOpen] = useState(false);
  const dropdownRef = useRef(null);
  const hoverOpenedAt = useRef(0);

  // Close menus whenever the page changes.
  useEffect(() => {
    setMenuOpen(false);
    setDrawerOpen(false);
    setDrawerServicesOpen(false);
  }, [location.pathname, location.search]);

  // Close the services menu on outside click or Escape.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    const onKey = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const servicesActive = serviceRoutes.includes(location.pathname);

  return (
    <>
      <div className="topbar">
        <div className="container">
          <div className="topbar-item">
            <PinIcon size={15} />
            <span>Home repair &amp; maintenance across {contact.city}</span>
          </div>
          <div className="topbar-links">
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a className="topbar-phone" href={`tel:${contact.phoneTel}`}>
              {contact.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-row">
          <Link to="/" className="header-logo" aria-label={`${contact.businessName} home`}>
            <img src="/assets/icons/logo.png" alt={contact.businessName} width="192" height="46" />
          </Link>

          <nav className="main-nav" aria-label="Main">
            <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
              Home
            </NavLink>
            <div
              ref={dropdownRef}
              className={`nav-dropdown${menuOpen ? " open" : ""}`}
              onMouseEnter={() => {
                hoverOpenedAt.current = Date.now();
                setMenuOpen(true);
              }}
              onMouseLeave={() => setMenuOpen(false)}
            >
              <button
                type="button"
                className={`nav-link${servicesActive ? " active" : ""}`}
                aria-expanded={menuOpen}
                aria-controls="services-menu"
                onClick={() => {
                  // A click right after the hover opened the menu should keep it open.
                  if (Date.now() - hoverOpenedAt.current < 500) return;
                  setMenuOpen((open) => !open);
                }}
              >
                Services
                <ChevronDownIcon size={14} strokeWidth={2.4} className="chevron" />
              </button>
              {menuOpen && (
                <div className="mega-menu" id="services-menu">
                  <div className="mega-menu-inner">
                    {services.map((service) => (
                      <div className="mega-col" key={service.id}>
                        <Link className="mega-col-title" to={`/service-details?${service.id}`}>
                          {service.title}
                        </Link>
                        {getSubServices(service).map((sub) => (
                          <Link className="mega-sub" key={sub.id} to={`/deep-service-details?${sub.id}`}>
                            {sub.title}
                          </Link>
                        ))}
                      </div>
                    ))}
                    <div className="mega-foot">
                      <span>Not sure what you need? Send us a photo on WhatsApp.</span>
                      <Link to="/service-details?5">Electrical maintenance</Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <a className="btn btn-outline" href={`tel:${contact.phoneTel}`}>
              <PhoneIcon size={16} />
              Call now
            </a>
            <Link className="btn btn-dark" to={bookingLink()}>
              Book a visit
            </Link>
            <button
              type="button"
              className="burger"
              aria-label={drawerOpen ? "Close menu" : "Open menu"}
              aria-expanded={drawerOpen}
              aria-controls="mobile-menu"
              onClick={() => setDrawerOpen((open) => !open)}
            >
              {drawerOpen ? <CloseIcon size={22} strokeWidth={2.2} /> : <MenuIcon size={22} strokeWidth={2.2} />}
            </button>
          </div>
        </div>

        {drawerOpen && (
          <nav className="mobile-drawer" id="mobile-menu" aria-label="Mobile">
            <NavLink to="/" end className="nav-link">
              Home
            </NavLink>
            <button
              type="button"
              className="nav-link"
              aria-expanded={drawerServicesOpen}
              onClick={() => setDrawerServicesOpen((open) => !open)}
            >
              Services
              <ChevronDownIcon
                size={14}
                strokeWidth={2.4}
                style={{ transform: drawerServicesOpen ? "rotate(180deg)" : "none" }}
              />
            </button>
            {drawerServicesOpen && (
              <div className="drawer-services">
                {services.map((service) => (
                  <Link key={service.id} to={`/service-details?${service.id}`}>
                    {service.title}
                  </Link>
                ))}
                <Link to="/service-details?5">Electrical maintenance</Link>
              </div>
            )}
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className="nav-link">
                {item.label}
              </NavLink>
            ))}
            <Link className="btn btn-primary btn-lg" to={bookingLink()}>
              Book a visit
            </Link>
          </nav>
        )}
      </header>
    </>
  );
};

export default Header;
