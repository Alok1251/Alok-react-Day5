import React from "react";

function UserCard({ user }) {

  // 🔹 Mock Job Titles
  const jobTitles = [
    "Software Engineer",
    "Product Manager",
    "QA Engineer",
    "DevOps Engineer",
    "UI/UX Designer"
  ];

  const jobTitle = jobTitles[user.id % jobTitles.length];

  // 🔹 Department
  const department = user.company.bs;

  // 🔹 Phones
  const personalPhone = user.phone + "-P";

  // 🔥 Mock Gender Logic (even = female, odd = male)
  const isFemale = user.id % 2 === 0;

  // 🔹 Avatar URLs
  const avatar = isFemale
    ? "https://randomuser.me/api/portraits/women/44.jpg"
    : "https://randomuser.me/api/portraits/men/44.jpg";

  return (
    <div className="card">

      {/* 🔥 Avatar */}
      <div style={{ textAlign: "center", marginBottom: "10px" }}>
        <img
          src={avatar}
          alt="avatar"
          style={{
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            border: "3px solid #eee"
          }}
        />
      </div>

      <h3>{user.name}</h3>

      <p><strong>Job Title:</strong> {jobTitle}</p>

      <p><strong>Department:</strong> {department}</p>

      <p><strong>Office Phone:</strong> {user.phone}</p>

      <p><strong>Personal Phone:</strong> {personalPhone}</p>

      <p><strong>Email:</strong> {user.email}</p>

    </div>
  );
}

export default UserCard;