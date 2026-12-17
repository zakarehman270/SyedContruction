import React from "react";
import { contact } from "../Data";
import usePageTitle from "../utils/usePageTitle";
import { PageHero } from "../components/Sections";

const TermAndCondition = () => {
  usePageTitle("Terms and privacy policy");
  return (
    <>
      <PageHero
        crumbs={[{ label: "Terms & conditions" }]}
        title="Terms and privacy policy"
        lead="Please read these terms before using our website or booking a service."
      />
      <section className="section" style={{ paddingTop: 56 }}>
        <div className="container legal">
          <h2>Using our services</h2>
          <p>
            By using this website or booking a service with {contact.businessName}, you agree to these terms. You
            may use our website and services only for lawful purposes.
          </p>
          <p>
            We may refuse, pause or stop a service if these terms are not followed, if the information you give us
            is false, or if we have reason to suspect misuse.
          </p>

          <h2>Bookings</h2>
          <ul>
            <li>A booking made online is a request. It is confirmed only when our team contacts you.</li>
            <li>
              Please give us correct contact details and address, and let us know about anything we should prepare
              for.
            </li>
            <li>
              If you need to change or cancel a booking, please tell us as early as possible on{" "}
              {contact.phoneDisplay}.
            </li>
          </ul>

          <h2>Your information</h2>
          <p>
            When you fill in a form on this website, you agree to give true, accurate and up-to-date information. We
            use your details only to contact you about your enquiry or booking and to provide the service you asked
            for.
          </p>
          <p>We do not sell your personal information to anyone.</p>

          <h2>Changes to these terms</h2>
          <p>
            We may update these terms from time to time by changing this page. Please check it now and then. If you
            keep using our website or services after a change, it means you accept the updated terms.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about these terms? Call or WhatsApp us on {contact.phoneDisplay} or email{" "}
            <a href={`mailto:${contact.email}`}>{contact.email}</a>.
          </p>
        </div>
      </section>
    </>
  );
};

export default TermAndCondition;
