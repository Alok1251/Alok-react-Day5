import React from "react";
import { getUserResource } from "../hooks/useUserResource";
import UserCard from "./UserCard";

const resource = getUserResource();

function UserGallery() {
  const users = resource.read(); // 🔥 Suspense magic

  return (
    <div className="grid">
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}

export default UserGallery;