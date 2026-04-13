import React, { Suspense } from "react";
import UserGallery from "../../features/users/components/UserGallery";
import Loader from "../../common/components/Loader";

/**
 * HomePage Component
 * Serves as the main landing page of the application.
 * Manages the layout and suspense boundaries for the user section.
 */
function HomePage() {
  return (
    <main className="page-content">
      <header className="page-header">
        <h1>Management Dashboard</h1>
        <p className="subtitle">Employee Directory and Resource Planning</p>
      </header>

      <section className="gallery-section">
        {/*
          React Suspense handles the asynchronous state of UserGallery.
          The Loader component is shown while the data is being fetched.
        */}
        <Suspense fallback={<Loader />}>
          <UserGallery />
        </Suspense>
      </section>
    </main>
  );
}

export default HomePage;
