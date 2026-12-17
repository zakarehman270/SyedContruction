import React, { useRef, useState } from "react";
import { contact, extraServices, reviews } from "../Data";
import usePageTitle from "../utils/usePageTitle";
import ServiceSearch from "../components/ServiceSearch";
import { CtaBand, FeatureList, HowItWorks, ServicesGrid } from "../components/Sections";
import { CalendarIcon, ChatIcon, PinIcon, PlayIcon, ShieldIcon, StarIcon, WrenchIcon } from "../components/Icons";

const videoSrc = encodeURI("/assets/WhatsApp Video 2024-07-07 at 7.43.03 PM.mp4");

const promises = [
  { icon: CalendarIcon, title: "Book online in a minute", text: "Pick your service, day and time" },
  { icon: ChatIcon, title: "Quick reply on WhatsApp", text: "Send a photo, get answers fast" },
  { icon: WrenchIcon, title: "Every trade, one team", text: "Carpentry to wiring to pipes" },
  { icon: PinIcon, title: `Local to ${contact.city}`, text: "Office in Blue Area" },
];

const Home = () => {
  usePageTitle("Home repair and maintenance in Islamabad");
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef(null);

  const playVideo = () => {
    setPlaying(true);
    // Start playback once the video element is on screen.
    requestAnimationFrame(() => videoRef.current?.play());
  };

  return (
    <>
      <section className="hero">
        <div className="grid-bg" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="hero-badge">
              <span>{contact.city}</span>
              Carpenters · Electricians · Plumbers · Handymen
            </div>
            <h1>
              Something broken at home? <em>Consider it fixed.</em>
            </h1>
            <p className="hero-lead">
              One trusted team for every repair in your home. Tell us what needs fixing, pick a time, and a
              skilled tradesman comes to your door to do the job properly.
            </p>
            <ServiceSearch />
          </div>
          <div className="hero-art">
            <div className="orb" aria-hidden="true" />
            <div className="ring" aria-hidden="true" />
            <img
              src="/assets/images/worker.webp"
              alt="Syed Construction tradesman in uniform with a tool belt"
              width="557"
              height="1000"
              fetchpriority="high"
            />
            <div className="float-card">
              <span className="icon-tile">
                <ShieldIcon size={22} />
              </span>
              <span>
                <strong>Skilled tradesmen</strong>
                <small>Right person for each job</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="promise-strip" aria-label="Why book with us">
        <div className="container promise-grid">
          {promises.map(({ icon: Icon, title, text }) => (
            <div className="promise-item" key={title}>
              <span className="icon-tile">
                <Icon size={22} />
              </span>
              <span>
                <strong>{title}</strong>
                <span>{text}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="services" style={{ paddingBottom: 40 }}>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Our services</div>
              <h2 className="section-title">Four trades. Every fix your home needs.</h2>
            </div>
            <p className="section-lead">
              From a squeaky door to a full rewiring, pick the trade and we send the right person.
            </p>
          </div>
          <ServicesGrid />
          <div className="extra-services">
            <strong>We also handle:</strong>
            <div className="tag-list">
              {extraServices.map((item) => (
                <span className="pill" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <HowItWorks />

      <section className="section section-soft" id="why-us">
        <div className="container split">
          <div className="media-frame">
            {playing ? (
              <video ref={videoRef} src={videoSrc} controls playsInline poster="/assets/images/video-poster.jpg" />
            ) : (
              <>
                <img className="poster" src="/assets/images/video-poster.jpg" alt="" loading="lazy" />
                <button type="button" className="play-btn" onClick={playVideo} aria-label="Play video">
                  <PlayIcon size={30} />
                </button>
                <div className="media-caption">See how we work</div>
              </>
            )}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
            <div>
              <div className="eyebrow">Why Syed Construction</div>
              <h2 className="section-title">People you can trust inside your home</h2>
            </div>
            <FeatureList />
          </div>
        </div>
      </section>

      {reviews.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head">
              <h2 className="section-title">What our customers say</h2>
            </div>
            <div className="card-grid">
              {reviews.map((review) => (
                <figure className="review-card" key={`${review.name}-${review.text}`}>
                  <div className="stars" role="img" aria-label="5 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <StarIcon key={star} size={18} />
                    ))}
                  </div>
                  <blockquote>{review.text}</blockquote>
                  <figcaption>
                    <span className="avatar" aria-hidden="true">
                      {review.name.charAt(0)}
                    </span>
                    <span>
                      <strong>{review.name}</strong>
                      <small>
                        {review.area}, {contact.city} · {review.service}
                      </small>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="cta-gap" aria-hidden="true" />
      <CtaBand />
    </>
  );
};

export default Home;
