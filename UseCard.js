// UserCard.js

import React from 'react';

// This component receives a 'user' object as a prop.
// We destructure it to get the name and email.
function UserCard({ user }) {
  return (
    <div className="user-card">
      <h2>{user.name}</h2>
      <p>{user.email}</p>
    </div>
  );
}

export default UserCard;