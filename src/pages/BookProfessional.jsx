import React, { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { contact, getService, services, whatsappLink } from "../Data";
import { useQueryId } from "../utils/useQuery";
import usePageTitle from "../utils/usePageTitle";
import sendEnquiry from "../utils/sendEnquiry";
import { isEmail, isPhone, required, validate } from "../utils/validation";
import FormField from "../components/FormField";
import { PageHero } from "../components/Sections";
import { ChatIcon, CheckIcon, PhoneIcon } from "../components/Icons";

const DAYS_AHEAD = 14;
const START_HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17];
// A slot today can be booked only if it starts at least this many minutes from now.
const MIN_LEAD_MINUTES = 60;
const HOUR_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8];

const startOfDay = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());

const formatTime = (hour, minutes) => {
  const suffix = hour >= 12 ? "PM" : "AM";
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${h12}:${minutes} ${suffix}`;
};

// Each slot is a half-hour start window, e.g. 8:00 AM – 8:30 AM.
const formatSlot = (hour) => `${formatTime(hour, "00")} – ${formatTime(hour, "30")}`;

const formatDateLong = (date) =>
  date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "2-digit" });

const isSlotOpen = (date, hour, now) => {
  if (startOfDay(date).getTime() !== startOfDay(now).getTime()) return true;
  const slotStart = new Date(date.getFullYear(), date.getMonth(), date.getDate(), hour, 0);
  return slotStart.getTime() - now.getTime() >= MIN_LEAD_MINUTES * 60 * 1000;
};

const BookProfessional = () => {
  usePageTitle("Book a visit");
  const { id, params } = useQueryId();
  const formRef = useRef(null);
  const now = useMemo(() => new Date(), []);

  // Next 14 days; skip today if no slot is left.
  const days = useMemo(() => {
    const list = Array.from({ length: DAYS_AHEAD + 1 }, (_, index) => {
      const day = startOfDay(now);
      day.setDate(day.getDate() + index);
      return day;
    });
    const todayHasSlots = START_HOURS.some((hour) => isSlotOpen(list[0], hour, now));
    return todayHasSlots ? list.slice(0, DAYS_AHEAD) : list.slice(1);
  }, [now]);

  const initialService = getService(id) ? id : "";
  const initialJob = params.get("job") || "";

  const [values, setValues] = useState({
    service: initialService,
    instruction: initialJob ? `Job: ${initialJob}\n` : "",
    numberOfHour: "1",
    first_name: "",
    last_name: "",
    phone: "",
    email: "",
    address: "",
    terms: false,
  });
  const [dayIndex, setDayIndex] = useState(0);
  const [slotHour, setSlotHour] = useState(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const selectedDay = days[dayIndex];
  const serviceTitle = getService(values.service)?.title || "";

  const setField = (event) => {
    const { name, value, type, checked } = event.target;
    setValues((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const pickDay = (index) => {
    setDayIndex(index);
    if (slotHour !== null && !isSlotOpen(days[index], slotHour, new Date())) setSlotHour(null);
  };

  const onSubmit = (event) => {
    event.preventDefault();
    const found = validate(
      { ...values, slot: slotHour === null ? "" : String(slotHour) },
      {
        service: (value) => (value ? "" : "Please choose a service."),
        slot: (value) => (value ? "" : "Please choose a start time."),
        first_name: required("first name"),
        last_name: required("last name"),
        phone: (value) => (isPhone(value) ? "" : "Please enter a valid phone number."),
        email: (value) => (isEmail(value) ? "" : "Please enter a valid email address."),
        address: required("address"),
        terms: (value) => (value ? "" : "Please accept the terms to continue."),
      },
    );
    setErrors(found);
    const firstError = Object.keys(found)[0];
    if (firstError) {
      const target = formRef.current?.querySelector(`[data-field="${firstError}"]`);
      target?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    setStatus("sending");
    sendEnquiry(event.currentTarget).then(
      () => {
        setStatus("sent");
        window.scrollTo({ top: 0, behavior: "smooth" });
      },
      () => setStatus("error"),
    );
  };

  const dateText = selectedDay ? formatDateLong(selectedDay) : "";
  const timeText = slotHour === null ? "" : formatSlot(slotHour);
  const hoursText = `${values.numberOfHour} ${values.numberOfHour === "1" ? "hour" : "hours"}`;

  const message = `
First Name:       ${values.first_name}
Last Name:        ${values.last_name}
Email:            ${values.email}
Phone:            ${values.phone}
Number Of Hours:  ${hoursText}
Service:          ${serviceTitle}
Address:          ${values.address}
Date:             ${dateText}
Start Time:       ${timeText}
Message:          ${values.instruction}
SubmittedFrom:    Booking Form
`;

  if (status === "sent") {
    return (
      <>
        <PageHero title="Booking request received" />
        <section className="section">
          <div className="container">
            <div className="form-card success-card">
              <span className="success-icon">
                <CheckIcon size={36} strokeWidth={2.6} />
              </span>
              <h2>Thank you, {values.first_name}!</h2>
              <p>
                We've received your request for <b>{serviceTitle}</b> on <b>{dateText}</b> at{" "}
                <b>{timeText}</b>. Our team will call you on {values.phone} shortly to confirm.
              </p>
              <div className="form-actions" style={{ justifyContent: "center" }}>
                <Link className="btn btn-dark btn-lg" to="/">
                  Back to home
                </Link>
                <a className="btn btn-whatsapp btn-lg" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  <ChatIcon size={20} />
                  WhatsApp us
                </a>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        crumbs={[{ label: "Book a visit" }]}
        title="Book a visit"
        lead="Tell us what needs doing and pick a time. Our team will call you to confirm."
      />

      <section className="section" style={{ paddingTop: 48 }}>
        <div className="container form-shell">
          <form className="form-card" ref={formRef} onSubmit={onSubmit} noValidate>
            {status === "error" && (
              <div className="alert alert-error" role="alert">
                Sorry, your request could not be sent. Please try again, or call or WhatsApp us on{" "}
                <a href={`tel:${contact.phoneTel}`}>{contact.phoneDisplay}</a>.
              </div>
            )}

            <div className="form-step">
              <h2 className="form-step-title">
                <span>1</span>What do you need?
              </h2>
              <div className="form-grid">
                <div data-field="service">
                  <FormField
                    id="service"
                    name="service_id"
                    as="select"
                    label="Service"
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
                </div>
                <FormField
                  id="numberOfHour"
                  name="numberOfHour"
                  as="select"
                  label="Estimated time needed"
                  value={values.numberOfHour}
                  onChange={setField}
                >
                  {HOUR_OPTIONS.map((hour) => (
                    <option key={hour} value={String(hour)}>
                      {hour} {hour === 1 ? "hour" : "hours"}
                    </option>
                  ))}
                </FormField>
                <FormField
                  id="instruction"
                  name="instruction"
                  as="textarea"
                  className="full"
                  label="Describe the job"
                  optional
                  placeholder="e.g. Mount a 55-inch TV in the lounge and hide the cables"
                  rows={4}
                  value={values.instruction}
                  onChange={setField}
                />
              </div>
            </div>

            <div className="form-step">
              <h2 className="form-step-title">
                <span>2</span>Pick a day and time
              </h2>
              <div className="field" style={{ marginBottom: 18 }}>
                <span className="field-label" id="day-label">
                  Day
                </span>
                <div className="date-strip" role="group" aria-labelledby="day-label">
                  {days.map((day, index) => (
                    <button
                      type="button"
                      key={day.toISOString()}
                      className={`date-btn${index === dayIndex ? " selected" : ""}`}
                      aria-pressed={index === dayIndex}
                      aria-label={formatDateLong(day)}
                      onClick={() => pickDay(index)}
                    >
                      <small>{day.toLocaleDateString("en-US", { weekday: "short" })}</small>
                      <strong>{day.getDate()}</strong>
                      <small>{day.toLocaleDateString("en-US", { month: "short" })}</small>
                    </button>
                  ))}
                </div>
              </div>
              <div className="field" data-field="slot">
                <span className="field-label" id="time-label">
                  Start time on {dateText}
                </span>
                <div className="option-grid" role="group" aria-labelledby="time-label">
                  {START_HOURS.map((hour) => {
                    const open = isSlotOpen(selectedDay, hour, now);
                    return (
                      <button
                        type="button"
                        key={hour}
                        className={`option-btn${slotHour === hour ? " selected" : ""}`}
                        aria-pressed={slotHour === hour}
                        aria-label={`Start between ${formatSlot(hour)}`}
                        disabled={!open}
                        onClick={() => {
                          setSlotHour(hour);
                          setErrors((current) => ({ ...current, slot: "" }));
                        }}
                      >
                        {formatTime(hour, "00")}
                      </button>
                    );
                  })}
                </div>
                {errors.slot && <span className="field-error">{errors.slot}</span>}
              </div>
            </div>

            <div className="form-step">
              <h2 className="form-step-title">
                <span>3</span>Your details
              </h2>
              <div className="form-grid">
                <div data-field="first_name">
                  <FormField
                    id="first_name"
                    name="first_name"
                    label="First name"
                    autoComplete="given-name"
                    value={values.first_name}
                    error={errors.first_name}
                    onChange={setField}
                  />
                </div>
                <div data-field="last_name">
                  <FormField
                    id="last_name"
                    name="last_name"
                    label="Last name"
                    autoComplete="family-name"
                    value={values.last_name}
                    error={errors.last_name}
                    onChange={setField}
                  />
                </div>
                <div data-field="phone">
                  <FormField
                    id="phone"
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
                </div>
                <div data-field="email">
                  <FormField
                    id="email"
                    name="email"
                    type="email"
                    label="Email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    value={values.email}
                    error={errors.email}
                    onChange={setField}
                  />
                </div>
                <div className="full" data-field="address">
                  <FormField
                    id="address"
                    name="address"
                    label="Address"
                    placeholder="House, street, sector"
                    autoComplete="street-address"
                    value={values.address}
                    error={errors.address}
                    onChange={setField}
                  />
                </div>
                <div className="full" data-field="terms">
                  <label className="check-field">
                    <input type="checkbox" name="terms" checked={values.terms} onChange={setField} />
                    <span>
                      I agree to the <Link to="/term-condition">terms and privacy policy</Link>.
                    </span>
                  </label>
                  {errors.terms && <span className="field-error">{errors.terms}</span>}
                </div>
              </div>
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
                  "Request booking"
                )}
              </button>
              <Link className="btn btn-outline btn-lg" to="/">
                Cancel
              </Link>
            </div>
          </form>

          <aside className="side-card" aria-label="Your booking">
            <h2>Your booking</h2>
            <ul className="summary-list">
              <li>
                <span>Service</span>
                <strong>{serviceTitle || "—"}</strong>
              </li>
              <li>
                <span>Day</span>
                <strong>{dateText}</strong>
              </li>
              <li>
                <span>Time</span>
                <strong>{timeText || "—"}</strong>
              </li>
              <li>
                <span>Estimated time</span>
                <strong>{hoursText}</strong>
              </li>
            </ul>
            <p>Prefer to talk? Call or WhatsApp us and we'll book it for you.</p>
            <div className="cta-actions">
              <a className="btn btn-primary" href={`tel:${contact.phoneTel}`}>
                <PhoneIcon size={16} />
                {contact.phoneDisplay}
              </a>
              <a className="btn btn-whatsapp" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <ChatIcon size={18} />
                WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
};

export default BookProfessional;
