import React from "react";
import { Link } from "react-router-dom";
import { getService, getServiceDetails, getSubServices, whatsappLink } from "../Data";
import { bookingLink, useQueryId } from "../utils/useQuery";
import usePageTitle from "../utils/usePageTitle";
import { ChatIcon } from "../components/Icons";
import {
  CtaBand,
  FeatureList,
  NotFoundState,
  PageHero,
  PointGrid,
  SubServiceList,
} from "../components/Sections";

// YouTube watch link -> privacy-friendly embed link.
const toEmbed = (url) => {
  const match = url && url.match(/[?&]v=([\w-]{6,})/);
  return match ? `https://www.youtube-nocookie.com/embed/${match[1]}` : null;
};

const ServiceDetails = () => {
  const { id } = useQueryId();
  const details = getServiceDetails(id);
  usePageTitle(details?.title);

  if (!details) {
    return <NotFoundState text="This service page doesn't exist. Have a look at our services on the home page." />;
  }

  const service = getService(details.bookId);
  const subServices = id === details.bookId ? getSubServices(service) : [];
  const embedUrl = toEmbed(details.video);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Services", to: "/#services" }, { label: details.title }]}
        title={details.title}
        lead={details.intro}
        image={details.img}
        imageAlt={details.title}
      >
        <Link className="btn btn-primary btn-lg" to={bookingLink(details.bookId)}>
          Book now
        </Link>
        <a
          className="btn btn-whatsapp btn-lg"
          href={whatsappLink(`Hi, I'd like to ask about ${details.title.toLowerCase()}.`)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <ChatIcon size={20} />
          Ask on WhatsApp
        </a>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">What we do</div>
              <h2 className="section-title">How we can help</h2>
            </div>
          </div>
          <PointGrid points={details.points} />
        </div>
      </section>

      {subServices.length > 0 && (
        <section className="section section-soft">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="eyebrow">Popular jobs</div>
                <h2 className="section-title">Choose your {service.title.toLowerCase()} job</h2>
              </div>
            </div>
            <SubServiceList items={subServices} />
          </div>
        </section>
      )}

      <section className="section">
        <div className="container split">
          {embedUrl && (
            <div className="video-frame">
              <iframe
                src={embedUrl}
                title={`${details.title} video`}
                loading="lazy"
                allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}
          <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
            <div>
              <div className="eyebrow">Why choose us</div>
              <h2 className="section-title">Work you can count on</h2>
            </div>
            <FeatureList />
          </div>
        </div>
      </section>

      <CtaBand serviceId={details.bookId} />
    </>
  );
};

export default ServiceDetails;
