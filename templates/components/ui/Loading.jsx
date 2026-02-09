/**
 * Loading Component
 * Responsibility: Display loading state
 */

/**
 * Loading spinner component
 */
const Loading = ({ message = "Loading..." }) => {
  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p>{message}</p>
    </div>
  );
};

export default Loading;
export { Loading };
