import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getSubServices, services, whatsappLink } from "../Data";
import { bookingLink } from "../utils/useQuery";
import { ArrowRightIcon, SearchIcon } from "./Icons";

// Every main service and every job, searchable by name.
const searchItems = services.flatMap((service) => [
  { key: `s-${service.id}`, label: service.title, group: "Service", serviceId: service.id, job: "" },
  ...getSubServices(service).map((sub) => ({
    key: `j-${sub.id}`,
    label: sub.title,
    group: service.title,
    serviceId: service.id,
    job: sub.title,
  })),
]);

const popular = ["TV mounting", "Leakage fixing", "Wiring", "Furniture assembly"];

const ServiceSearch = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState(null);
  const boxRef = useRef(null);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return searchItems;
    return searchItems.filter(
      (item) => item.label.toLowerCase().includes(term) || item.group.toLowerCase().includes(term),
    );
  }, [query]);

  useEffect(() => {
    const onClick = (event) => {
      if (boxRef.current && !boxRef.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const goToBooking = (item) => {
    if (item) {
      navigate(bookingLink(item.serviceId, item.job));
      return;
    }
    const typed = query.trim();
    navigate(bookingLink("", typed));
  };

  const pick = (item) => {
    setPicked(item);
    setQuery(item.label);
    setOpen(false);
  };

  const onSubmit = (event) => {
    event.preventDefault();
    if (picked && picked.label === query) {
      goToBooking(picked);
      return;
    }
    // Use the best match for what was typed, if there is one.
    const term = query.trim().toLowerCase();
    const match = term ? results[0] : null;
    goToBooking(match);
  };

  const onKeyDown = (event) => {
    if (!open && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
      setOpen(true);
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((index) => Math.min(index + 1, results.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((index) => Math.max(index - 1, 0));
    } else if (event.key === "Enter" && open && results[active]) {
      event.preventDefault();
      pick(results[active]);
    } else if (event.key === "Escape") {
      setOpen(false);
    }
  };

  const findItem = (label) => searchItems.find((item) => item.label === label);

  return (
    <>
      <form className="service-search" ref={boxRef} onSubmit={onSubmit} role="search">
        <div className="search-row">
          <label className="search-field" htmlFor="service-search-input">
            <SearchIcon size={22} strokeWidth={2.2} />
            <span>
              <span className="search-label">What needs fixing?</span>
              <input
                id="service-search-input"
                type="text"
                autoComplete="off"
                placeholder="e.g. TV mounting, leaking pipe"
                value={query}
                role="combobox"
                aria-expanded={open}
                aria-controls="service-search-results"
                aria-autocomplete="list"
                onFocus={() => setOpen(true)}
                onKeyDown={onKeyDown}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setPicked(null);
                  setActive(0);
                  setOpen(true);
                }}
              />
            </span>
          </label>
          <button type="submit" className="btn btn-primary btn-lg">
            Book now
            <ArrowRightIcon size={18} strokeWidth={2.4} />
          </button>
        </div>
        {open && (
          <ul className="search-results" id="service-search-results" role="listbox">
            {results.map((item, index) => (
              <li key={item.key} role="option" aria-selected={index === active}>
                <button
                  type="button"
                  className={`search-option${index === active ? " active" : ""}`}
                  onMouseEnter={() => setActive(index)}
                  onClick={() => pick(item)}
                >
                  <b>{item.label}</b>
                  <small>{item.group}</small>
                </button>
              </li>
            ))}
            {results.length === 0 && (
              <li className="search-empty">
                Not on the list?{" "}
                <a href={whatsappLink(`Hi, I need help with: ${query}`)} target="_blank" rel="noopener noreferrer">
                  Tell us on WhatsApp
                </a>{" "}
                and we will help.
              </li>
            )}
          </ul>
        )}
      </form>
      <div className="chip-row">
        <span className="chip-row-label">Popular:</span>
        {popular.map((label) => (
          <button key={label} type="button" className="hero-chip" onClick={() => goToBooking(findItem(label))}>
            {label}
          </button>
        ))}
      </div>
    </>
  );
};

export default ServiceSearch;
