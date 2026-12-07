import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './UserData.css';

const UserData = () => {
  const { userId } = useParams();
  const [userDetailsData, setUserDetailsData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("Current userId from URL:", userId); 
    const fetchUserDetails = async () => {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users/" + userId);


        if (!response.ok) throw new Error("User not found");
        const data = await response.json();
        setUserDetailsData(data);
      } catch (error) {
        console.log("Error fetching user details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetails();
  }, [userId]);

  if (loading) return <h1>Loading user details...</h1>;
  if (!userDetailsData) return <p>User not found.</p>;

  return (
    <div className="user-details-container">
      <Link to="/users">← Back to Users</Link>
      
      <h1>{userDetailsData.name}</h1>
      <p><strong>Username:</strong> @{userDetailsData.username}</p>
      <p><strong>Email:</strong> {userDetailsData.email}</p>
      <p><strong>Phone:</strong> {userDetailsData.phone}</p>
      <p><strong>Website:</strong> {userDetailsData.website}</p>

      <h3>Address</h3>
      <p>
        {userDetailsData.address?.street}, {userDetailsData.address?.suite}<br />
        {userDetailsData.address?.city}, {userDetailsData.address?.zipcode}
      </p>

      <h3>Company</h3>
      <p><strong>Name:</strong> {userDetailsData.company?.name}</p>
      <p><strong>Catchphrase:</strong> "{userDetailsData.company?.catchPhrase}"</p>
      <p><strong>Business:</strong> {userDetailsData.company?.bs}</p>
    </div>
  );
};

export default UserData;
