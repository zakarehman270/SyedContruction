import React from "react";
import { Link } from "react-router-dom";
import { contact } from "../Data";
import usePageTitle from "../utils/usePageTitle";
import { bookingLink } from "../utils/useQuery";
import { CtaBand, FeatureList, HowItWorks, PageHero, PointGrid, ServicesGrid } from "../components/Sections";

const risks = [
  {
    title: "Hidden pipes and wires",
    text: "Drilling in the wrong place can hit a water pipe or an electric cable inside the wall. We check before we drill.",
  },
  {
    title: "Weak fixings",
    text: "The wrong screw or wall plug can't hold the weight, and shelves, TVs or lights can fall later. We use fixings that match the wall and the load.",
  },
  {
    title: "Fittings that aren't level",
    text: "A crooked fitting puts uneven weight on one side and loosens over time. We level everything properly.",
  },
  {
    title: "Mess left behind",
    text: "Loose nails, dust and offcuts can hurt someone. We clean up before we leave.",
  },
];

const AboutUs = () => {
  usePageTitle("About us");
  return (
    <>
      <PageHero
        crumbs={[{ label: "About us" }]}
        title="Your local team for home repairs in Islamabad"
        lead={`${contact.businessName} looks after homes and offices across ${contact.city}. Carpentry, electrical work, plumbing and handyman jobs, all from one trusted team.`}
        image="/assets/images/carpenters.jpg"
        imageAlt="Our carpenter fitting a wooden shelf"
      >
        <Link className="btn btn-primary btn-lg" to={bookingLink()}>
          Book a visit
        </Link>
        <Link className="btn btn-ghost-light btn-lg" to="/contact-us">
          Contact us
        </Link>
      </PageHero>

      <section className="section">
        <div className="container split">
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div className="eyebrow">Who we are</div>
            <h2 className="section-title">Making home repairs simple</h2>
            <p className="section-lead">
              Finding a reliable carpenter, electrician or plumber shouldn't be hard. We bring skilled tradesmen to
              your door, at a time that suits you, and make sure the job is done properly.
            </p>
            <p className="section-lead">
              Whether it's a dripping tap, a new chandelier, a TV on the wall or furniture that needs fixing, you
              only need to make one call. We explain the work clearly, respect your home and clean up when we're
              done.
            </p>
          </div>
          <div className="media-frame">
            <img src="/assets/images/RoutineMaintenance.jpg" alt="Our tradesman with his tool box" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Our promise</div>
              <h2 className="section-title">What you can expect from us</h2>
            </div>
          </div>
          <FeatureList />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Why it matters</div>
              <h2 className="section-title">The risks of a poorly done job</h2>
            </div>
            <p className="section-lead">
              Cheap, rushed work often costs more later. Here's what we take care to avoid.
            </p>
          </div>
          <PointGrid points={risks} />
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Our services</div>
              <h2 className="section-title">What we do</h2>
            </div>
          </div>
          <ServicesGrid />
        </div>
      </section>

      <HowItWorks />
      <CtaBand />
    </>
  );
};

export default AboutUs;
