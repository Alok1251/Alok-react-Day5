import React from "react";

/**
 * Loader component displayed during asynchronous data fetching
 * used as a fallback for React Suspense.
 */
function Loader() {
  return (
    <div className="loader-container">
      <h2>Loading data, please wait...</h2>
    </div>
  );
}

export default Loader;