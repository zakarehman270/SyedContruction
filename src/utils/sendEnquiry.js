import emailjs from "emailjs-com";

// Same EmailJS service, template and key the site already used.
const SERVICE_ID = "service_ypnk2tw";
const TEMPLATE_ID = "template_bwjal6o";
const PUBLIC_KEY = "bMmOHpMi7ktjLFOFl";

// Sends the form. The template reads the hidden "message" field and the named inputs.
const sendEnquiry = (formElement) =>
  emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formElement, PUBLIC_KEY);

export default sendEnquiry;
