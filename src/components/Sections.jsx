import React from "react";
import { Link } from "react-router-dom";
import { contact, getSubServices, services, whatsappLink } from "../Data";
import { bookingLink } from "../utils/useQuery";
import { ArrowRightIcon, ChatIcon, CheckIcon } from "./Icons";

// Four main service cards.
export const ServicesGrid = () => (
  <div className="card-grid">
    {services.map((service, index) => (
      <article className="svc-card" key={service.id}>
        <Link to={`/service-details?${service.id}`} className="svc-media" tabIndex={-1} aria-hidden="true">
          <img src={service.img} alt="" loading="lazy" />
          <span className="svc-num">{String(index + 1).padStart(2, "0")}</span>
        </Link>
        <div className="svc-body">
          <h3>
            <Link to={`/service-details?${service.id}`}>{service.title}</Link>
          </h3>
          <p>{service.blurb}</p>
          <div className="tag-list">
            {getSubServices(service).map((sub) => (
              <Link className="tag" key={sub.id} to={`/deep-service-details?${sub.id}`}>
                {sub.title}
              </Link>
            ))}
          </div>
          <div className="svc-actions">
            <Link className="btn btn-dark" to={bookingLink(service.id)}>
              Book
            </Link>
            <Link className="btn btn-outline" to={`/service-details?${service.id}`}>
              Details
            </Link>
          </div>
        </div>
      </article>
    ))}
  </div>
);

export const HowItWorks = () => (
  <section className="section" id="how-it-works">
    <div className="container">
      <div className="section-head-center">
        <div className="eyebrow">How it works</div>
        <h2 className="section-title">Fixed in three easy steps</h2>
      </div>
      <div className="card-grid">
        <div className="step-card">
          <span className="step-num">01</span>
          <h3>Tell us the problem</h3>
          <p>Choose a service and add a short note. A photo on WhatsApp helps us come prepared.</p>
        </div>
        <div className="step-card">
          <span className="step-num">02</span>
          <h3>Pick a day and time</h3>
          <p>Select a slot that suits you. Our team calls you back to confirm the details.</p>
        </div>
        <div className="step-card dark">
          <span className="step-num">03</span>
          <h3>We fix it properly</h3>
          <p>A skilled tradesman arrives, does the job with care and leaves your home clean.</p>
        </div>
      </div>
    </div>
  </section>
);

export const whyUsPoints = [
  {
    title: "One call, every trade",
    text: "No hunting for a different worker for each job. We handle it all.",
  },
  {
    title: "Done right the first time",
    text: "Experienced hands, proper tools and work you will not have to redo.",
  },
  {
    title: "Clear and honest",
    text: "We explain the work before we start, so there are no surprises.",
  },
  {
    title: "Respect for your home",
    text: "We arrive on time, work carefully and clean up before we leave.",
  },
];

export const FeatureList = () => (
  <div className="feature-grid">
    {whyUsPoints.map((point) => (
      <div className="feature" key={point.title}>
        <h3>{point.title}</h3>
        <p>{point.text}</p>
      </div>
    ))}
  </div>
);

export const PointGrid = ({ points }) => (
  <div className="point-grid">
    {points.map((point) => (
      <div className="point-card" key={point.title}>
        <span className="check-dot">
          <CheckIcon size={18} strokeWidth={2.6} />
        </span>
        <div>
          <h3>{point.title}</h3>
          <p>{point.text}</p>
        </div>
      </div>
    ))}
  </div>
);

export const SubServiceList = ({ items }) => (
  <div className="point-grid">
    {items.map((sub) => (
      <Link className="sub-card" key={sub.id} to={`/deep-service-details?${sub.id}`}>
        <img src={sub.img} alt="" loading="lazy" />
        <span>
          <strong>{sub.title}</strong>
          <small>See what's included</small>
        </span>
        <ArrowRightIcon size={18} className="arrow" />
      </Link>
    ))}
  </div>
);

export const CtaBand = ({
  title = "Got a job that needs doing? Let's sort it today.",
  serviceId,
  job,
}) => (
  <div className="container cta-wrap">
    <div className="cta-band">
      <div className="orb" aria-hidden="true" />
      <div className="cta-copy">
        <h2>{title}</h2>
        <p>
          Call or WhatsApp us on <span className="nowrap">{contact.phoneDisplay}</span>, or book online and
          we will call you back.
        </p>
      </div>
      <div className="cta-actions">
        <Link className="btn btn-primary btn-lg" to={bookingLink(serviceId, job)}>
          Book online
        </Link>
        <a className="btn btn-whatsapp btn-lg" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
          <ChatIcon size={20} />
          WhatsApp
        </a>
        <a className="btn btn-ghost-light btn-lg" href={`tel:${contact.phoneTel}`}>
          Call now
        </a>
      </div>
    </div>
  </div>
);

// Shown when a link points to a service or post that doesn't exist.
export const NotFoundState = ({ text = "We couldn't find that page." }) => (
  <div className="container empty-state">
    <h1 className="section-title">Page not found</h1>
    <p>{text}</p>
    <Link className="btn btn-dark" to="/">
      Go to home page
    </Link>
  </div>
);

// Dark header used at the top of inner pages.
export const PageHero = ({ crumbs = [], title, lead, image, imageAlt = "", children }) => (
  <section className="page-hero">
    <div className="grid-bg" aria-hidden="true" />
    <div className={`container page-hero-inner${image ? "" : " single"}`}>
      <div>
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb">
            <ol className="breadcrumbs">
              <li>
                <Link to="/">Home</Link>
              </li>
              {crumbs.map((crumb) => (
                <li key={crumb.label}>
                  {crumb.to ? <Link to={crumb.to}>{crumb.label}</Link> : <span aria-current="page">{crumb.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1>{title}</h1>
        {lead && <p className="hero-lead">{lead}</p>}
        {children && <div className="page-hero-actions">{children}</div>}
      </div>
      {image && (
        <div className="page-hero-media">
          <img src={image} alt={imageAlt} />
        </div>
      )}
    </div>
  </section>
);
