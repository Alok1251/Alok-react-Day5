import React from "react";
import { getUserResource } from "../hooks/useUserResource";
import UserCard from "./UserCard";

// Initialize the data resource outside the component to prevent re-fetching on re-renders.
// This resource will be shared across the application where needed.
const resource = getUserResource();

/**
 * UserGallery Component
 * Fetches and displays a grid of UserCard components using React Suspense features.
 */
function UserGallery() {
  // Read from the resource. If the data is not ready, this will throw a promise
  // that will be caught by the nearest Suspense boundary.
  const users = resource.read();

  return (
    <div className="user-grid">
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}

export default UserGallery;