import React, { useState, useEffect } from 'react';
import './UsersData.css';
import { NavLink } from 'react-router-dom';

const UsersData = () => {
  const [usersData, setUsersData] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!response.ok) throw new Error("Network response was not ok");
        const data = await response.json();
        setUsersData(data);
      } catch (error) {
        console.log("Error while fetching users: " + error);
      }
    };
    fetchUsers();
  }, []);

  return (
    <div className="users-container">
      <h2 className="users-title">Users</h2>
      <ul className="users-grid">
        {usersData.map((eachUser) => (
          <li key={eachUser.id} className="user-card">
            <NavLink to={`/users/${eachUser.id}`}>
              <h3>{eachUser.name}</h3>
              <p>@{eachUser.username}</p>
              <p>{eachUser.email}</p>
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UsersData;
