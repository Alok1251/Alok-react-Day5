import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

/**
 * Application Entry Point
 * Mounts the React application to the DOM's root element.
 * Wrapped in StrictMode to identify potential problems during development.
 */
const rootElement = document.getElementById("root");

if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}