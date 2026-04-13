import React from "react";
import HomePage from "./pages/HomePage/HomePage";

/**
 * Global Styles
 */
import "./common/styles/global.css";
import "./common/styles/app.css";

/**
 * Root Application Component
 * Responsible for global provider setup (e.g., Theme, Auth, QueryClient)
 * and top-level routing.
 */
function App() {
  return (
    <div className="app-container">
      {/* 
        In an enterprise app, we would have a Router here 
        defining multiple routes using React Router or similar.
      */}
      <HomePage />
    </div>
  );
}

export default App;