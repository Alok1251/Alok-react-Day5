import React, { Suspense } from "react";
import UserGallery from "./components/UserGallery";
import Loader from "./components/Loader";
import "./styles/app.css";

function App() {
  return (
    <div className="container">
      <h1>User Card Gallery</h1>

      <Suspense fallback={<Loader />}>
        <UserGallery />
      </Suspense>
    </div>
  );
}

export default App;