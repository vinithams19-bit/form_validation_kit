import React, { useId } from "react";

function ValidationField({
  id,
  name,
  label,
  type = "text",
  value,
  error,
  success,
  hint,
  placeholder,
  autoComplete,
  onChange,
  onBlur,
  trailingAction,
}) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={`field${error ? " field-error" : ""}${success ? " field-success" : ""}`}>
      <label className="field-label" htmlFor={inputId}>{label}</label>
      <div className="field-control">
        <input
          id={inputId}
          name={name}
          type={type}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          required
          onChange={onChange}
          onBlur={onBlur}
        />
        {trailingAction}
      </div>
      {hint && <p className="field-hint" id={hintId}>{hint}</p>}
      {error && <p className="field-message field-message-error" id={errorId} role="status">{error}</p>}
      {success && <p className="field-message field-message-success" role="status"><span aria-hidden="true">✓</span> Looks good</p>}
    </div>
  );
}

export default ValidationField;
