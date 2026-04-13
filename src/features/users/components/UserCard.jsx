import React from "react";

/**
 * UserCard Component
 * Displays individual user information in a styled card layout.
 * 
 * @param {Object} props - Component props
 * @param {Object} props.user - The user data object
 */
function UserCard({ user }) {
  // Define available job titles for mock assignment
  const jobTitles = [
    "Software Engineer",
    "Product Manager",
    "QA Engineer",
    "DevOps Engineer",
    "UI/UX Designer"
  ];

  // Assign a job title based on user ID
  const jobTitle = jobTitles[user.id % jobTitles.length];

  // Map department from company business strategy
  const department = user.company.bs;

  // Format personal phone number
  const personalPhone = `${user.phone}-P`;

  // Logic to determine avatar gender (Even IDs = Female, Odd IDs = Male)
  const isFemale = user.id % 2 === 0;

  // Select profile image URL
  const avatarUrl = isFemale
    ? "https://randomuser.me/api/portraits/women/44.jpg"
    : "https://randomuser.me/api/portraits/men/44.jpg";

  return (
    <div className="card">
      {/* User Avatar Section */}
      <div className="avatar-container">
        <img
          src={avatarUrl}
          alt={`${user.name}'s profile`}
          className="avatar-image"
        />
      </div>

      {/* User Basic Info */}
      <h3 className="user-name">{user.name}</h3>

      {/* Professional Details */}
      <div className="user-details">
        <p>
          <strong>Job Title:</strong> {jobTitle}
        </p>
        <p>
          <strong>Department:</strong> {department}
        </p>
        <p>
          <strong>Office Phone:</strong> {user.phone}
        </p>
        <p>
          <strong>Personal Phone:</strong> {personalPhone}
        </p>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
      </div>
    </div>
  );
}

export default UserCard;