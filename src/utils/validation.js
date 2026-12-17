const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const isEmail = (value) => EMAIL_RE.test(value.trim());

// Accepts local and international formats, e.g. 0304-5979066 or +92 304 5979066.
export const isPhone = (value) => {
  const digits = value.replace(/[\s()-]/g, "").replace(/^\+/, "");
  return /^\d{10,15}$/.test(digits);
};

// Returns an object of field -> error message for the given rules.
export const validate = (values, rules) =>
  Object.entries(rules).reduce((errors, [field, check]) => {
    const message = check(values[field] ?? "", values);
    if (message) errors[field] = message;
    return errors;
  }, {});

export const required = (label) => (value) =>
  String(value).trim() ? "" : `Please enter your ${label}.`;
