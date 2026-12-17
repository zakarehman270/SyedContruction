import React from "react";

// Label + input/select/textarea + error message, wired up for screen readers.
const FormField = ({ id, label, error, optional, as = "input", className = "", children, ...inputProps }) => {
  const Tag = as;
  const errorId = `${id}-error`;
  return (
    <div className={`field ${className}`}>
      <label htmlFor={id}>
        {label} {optional && <span className="optional">(optional)</span>}
      </label>
      <Tag
        id={id}
        className={`input${error ? " invalid" : ""}`}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={error ? errorId : undefined}
        {...inputProps}
      >
        {children}
      </Tag>
      {error && (
        <span className="field-error" id={errorId}>
          {error}
        </span>
      )}
    </div>
  );
};

export default FormField;
