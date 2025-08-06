// App.js

import React, { useState, useEffect } from 'react';
import UserCard from './UserCard'; // Import the child component

function App() {
  // 1. STATE MANAGEMENT
  // State for the full list of users from the API
  const [users, setUsers] = useState([]);
  // State to handle the loading message
  const [isLoading, setIsLoading] = useState(true);
  // State for the text in the search input field
  const [searchTerm, setSearchTerm] = useState('');

  // 2. DATA FETCHING WITH useEffect
  // This effect runs only ONCE, after the component first renders,
  // because of the empty dependency array [].
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await response.json();
        setUsers(data); // Store the fetched users in state
        setIsLoading(false); // Turn off the loading message
      } catch (error) {
        console.error("Failed to fetch users:", error);
        setIsLoading(false); // Also turn off loading on error
      }
    };

    fetchUsers();
  }, []);

  // 3. EVENT HANDLING
  // This function updates the searchTerm state every time you type
  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  // 4. FILTERING LOGIC
  // Before mapping, we filter the 'users' array based on the searchTerm.
  // We make both the name and search term lowercase for case-insensitive matching.
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 5. CONDITIONAL RENDERING
  // If isLoading is true, we show a loading message.
  if (isLoading) {
    return <div>Loading...</div>;
  }

  // 6. MAPPING AND PROPS
  // We render the final UI.
  return (
    <div className="app">
      <h1>User Directory</h1>
      <input
        type="text"
        placeholder="Search by name..."
        className="search-input"
        onChange={handleSearchChange}
      />
      <div className="user-list">
        {/* We map over the FILTERED array, not the original one. */}
        {filteredUsers.map(user => (
          // For each user, we render a UserCard component.
          // We pass the entire 'user' object as a prop.
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}

export default App;