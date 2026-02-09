/**
 * Error Component
 * Responsibility: Display error state with retry option
 */

import { Button } from "./Button";

/**
 * Error display component
 */
export const ErrorDisplay = ({ error, onRetry }) => {
  return (
    <div className="error-container">
      <h3>Something went wrong</h3>
      <p>{error || "An unexpected error occurred"}</p>
      {onRetry && <Button onClick={onRetry}>Try Again</Button>}
    </div>
  );
};
