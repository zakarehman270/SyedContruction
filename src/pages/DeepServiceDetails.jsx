import React from "react";
import { Link } from "react-router-dom";
import { contact, getDeepService, getService, getSubServices, whatsappLink } from "../Data";
import { bookingLink, useQueryId } from "../utils/useQuery";
import usePageTitle from "../utils/usePageTitle";
import { ChatIcon } from "../components/Icons";
import { CtaBand, HowItWorks, NotFoundState, PageHero, PointGrid, SubServiceList } from "../components/Sections";

const DeepServiceDetails = () => {
  const { id } = useQueryId();
  const job = getDeepService(id);
  const service = job ? getService(job.serviceId) : null;
  const title = job ? `${job.title} in ${contact.city}` : "";
  usePageTitle(title);

  if (!job) {
    return <NotFoundState text="This service page doesn't exist. Have a look at our services on the home page." />;
  }

  const related = getSubServices(service).filter((sub) => sub.id !== job.id);

  return (
    <>
      <PageHero
        crumbs={[
          { label: service.title, to: `/service-details?${service.id}` },
          { label: job.title },
        ]}
        title={title}
        lead={job.intro}
        image={job.img}
        imageAlt={job.title}
      >
        <Link className="btn btn-primary btn-lg" to={bookingLink(service.id, job.title)}>
          Book this job
        </Link>
        <a
          className="btn btn-whatsapp btn-lg"
          href={whatsappLink(`Hi, I need help with ${job.title.toLowerCase()}.`)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <ChatIcon size={20} />
          Send a photo
        </a>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">What's included</div>
              <h2 className="section-title">What we take care of</h2>
            </div>
          </div>
          <PointGrid points={job.points} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section-soft">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="eyebrow">More {service.title.toLowerCase()} services</div>
                <h2 className="section-title">Other jobs we do</h2>
              </div>
              <Link className="btn btn-outline" to={`/service-details?${service.id}`}>
                All {service.title.toLowerCase()} services
              </Link>
            </div>
            <SubServiceList items={related} />
          </div>
        </section>
      )}

      <HowItWorks />
      <CtaBand serviceId={service.id} job={job.title} />
    </>
  );
};

export default DeepServiceDetails;
