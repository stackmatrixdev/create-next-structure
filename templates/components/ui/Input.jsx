/**
 * Input Component
 * Responsibility: Reusable form input with validation display
 */

/**
 * Base input component
 * @param {string} label - Input label
 * @param {string} error - Error message
 * @param {string} type - Input type
 */
export const Input = ({
  label,
  error,
  type = "text",
  className = "",
  ...props
}) => {
  return (
    <div className={`input-wrapper ${className}`}>
      {label && <label className="input-label">{label}</label>}
      <input
        type={type}
        className={`input ${error ? "input-error" : ""}`}
        {...props}
      />
      {error && <span className="error-message">{error}</span>}
    </div>
  );
};
