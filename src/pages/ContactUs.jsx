import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { contact, getService, mapsLink, services, whatsappLink } from "../Data";
import usePageTitle from "../utils/usePageTitle";
import sendEnquiry from "../utils/sendEnquiry";
import { isEmail, isPhone, required, validate } from "../utils/validation";
import FormField from "../components/FormField";
import { PageHero } from "../components/Sections";
import { ChatIcon, CheckIcon, MailIcon, PhoneIcon, PinIcon } from "../components/Icons";

const emptyValues = {
  first_name: "",
  last_name: "",
  email: "",
  phone: "",
  address: "",
  service: "",
  instruction: "",
};

const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(contact.address)}&output=embed`;

const ContactUs = () => {
  usePageTitle("Contact us");
  const formRef = useRef(null);
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const setField = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const serviceTitle = getService(values.service)?.title || "";

  const onSubmit = (event) => {
    event.preventDefault();
    const found = validate(values, {
      first_name: required("first name"),
      last_name: required("last name"),
      email: (value) => (isEmail(value) ? "" : "Please enter a valid email address."),
      phone: (value) => (isPhone(value) ? "" : "Please enter a valid phone number."),
      address: required("address"),
      service: (value) => (value ? "" : "Please choose a service."),
    });
    setErrors(found);
    const firstError = Object.keys(found)[0];
    if (firstError) {
      formRef.current?.querySelector(`#contact-${firstError}`)?.focus();
      return;
    }
    setStatus("sending");
    sendEnquiry(event.currentTarget).then(
      () => setStatus("sent"),
      () => setStatus("error"),
    );
  };

  const message = `
First Name:        ${values.first_name}
Last Name:         ${values.last_name}
Email:             ${values.email}
Phone:             ${values.phone}
Address:           ${values.address}
Service:           ${serviceTitle}
Message:           ${values.instruction}
SubmittedFrom:     Contact Us Form
`;

  return (
    <>
      <PageHero
        crumbs={[{ label: "Contact us" }]}
        title="Let's talk about your job"
        lead="Fill in the form and we'll get back to you within 24 hours. For anything urgent, call or WhatsApp us."
      />

      <section className="section" style={{ paddingTop: 48 }}>
        <div className="container form-shell">
          {status === "sent" ? (
            <div className="form-card success-card">
              <span className="success-icon">
                <CheckIcon size={36} strokeWidth={2.6} />
              </span>
              <h2>Thanks, {values.first_name}!</h2>
              <p>We've received your message and will get back to you within 24 hours.</p>
              <div className="form-actions" style={{ justifyContent: "center" }}>
                <Link className="btn btn-dark btn-lg" to="/">
                  Back to home
                </Link>
                <button
                  type="button"
                  className="btn btn-outline btn-lg"
                  onClick={() => {
                    setValues(emptyValues);
                    setStatus("idle");
                  }}
                >
                  Send another message
                </button>
              </div>
            </div>
          ) : (
            <form className="form-card" ref={formRef} onSubmit={onSubmit} noValidate>
              {status === "error" && (
                <div className="alert alert-error" role="alert">
                  Sorry, your message could not be sent. Please try again, or call or WhatsApp us on{" "}
                  <a href={`tel:${contact.phoneTel}`}>{contact.phoneDisplay}</a>.
                </div>
              )}
              <div className="form-grid">
                <FormField
                  id="contact-first_name"
                  name="first_name"
                  label="First name"
                  autoComplete="given-name"
                  value={values.first_name}
                  error={errors.first_name}
                  onChange={setField}
                />
                <FormField
                  id="contact-last_name"
                  name="last_name"
                  label="Last name"
                  autoComplete="family-name"
                  value={values.last_name}
                  error={errors.last_name}
                  onChange={setField}
                />
                <FormField
                  id="contact-email"
                  name="email"
                  type="email"
                  label="Email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={values.email}
                  error={errors.email}
                  onChange={setField}
                />
                <FormField
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  label="Phone number"
                  placeholder="03XX-XXXXXXX"
                  autoComplete="tel"
                  inputMode="tel"
                  value={values.phone}
                  error={errors.phone}
                  onChange={setField}
                />
                <FormField
                  id="contact-address"
                  name="address"
                  label="Address"
                  placeholder="House, street, sector"
                  autoComplete="street-address"
                  value={values.address}
                  error={errors.address}
                  onChange={setField}
                />
                <FormField
                  id="contact-service"
                  name="service_id"
                  as="select"
                  label="Service you need"
                  value={values.service}
                  error={errors.service}
                  onChange={(event) => setField({ target: { name: "service", value: event.target.value } })}
                >
                  <option value="">Choose a service</option>
                  {services.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.title}
                    </option>
                  ))}
                </FormField>
                <FormField
                  id="contact-instruction"
                  name="instruction"
                  as="textarea"
                  className="full"
                  label="Your message"
                  optional
                  placeholder="Tell us a little about the job"
                  rows={5}
                  value={values.instruction}
                  onChange={setField}
                />
              </div>
              <textarea name="message" value={message} readOnly hidden />
              <div className="form-actions">
                <button type="submit" className="btn btn-primary btn-lg" disabled={status === "sending"}>
                  {status === "sending" ? (
                    <>
                      <span className="spinner" aria-hidden="true" />
                      Sending…
                    </>
                  ) : (
                    "Send message"
                  )}
                </button>
              </div>
            </form>
          )}

          <aside className="side-card" aria-label="Contact details">
            <h2>Reach us directly</h2>
            <div className="contact-list">
              <div className="contact-item">
                <span className="icon-tile">
                  <PhoneIcon size={20} />
                </span>
                <div>
                  <small>Call or WhatsApp</small>
                  <a href={`tel:${contact.phoneTel}`}>{contact.phoneDisplay}</a>
                </div>
              </div>
              <div className="contact-item">
                <span className="icon-tile">
                  <MailIcon size={20} />
                </span>
                <div>
                  <small>Email</small>
                  <a className="break-all" href={`mailto:${contact.email}`}>
                    {contact.email}
                  </a>
                </div>
              </div>
              <div className="contact-item">
                <span className="icon-tile">
                  <PinIcon size={20} />
                </span>
                <div>
                  <small>Office</small>
                  <a href={mapsLink} target="_blank" rel="noopener noreferrer">
                    {contact.address}
                  </a>
                </div>
              </div>
            </div>
            <a className="btn btn-whatsapp btn-lg" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <ChatIcon size={20} />
              Chat on WhatsApp
            </a>
            <div className="map-frame">
              <iframe
                src={mapEmbed}
                title={`Map showing ${contact.address}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
};

export default ContactUs;
