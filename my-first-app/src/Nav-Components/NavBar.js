import React from 'react'
import { NavLink } from 'react-router-dom'
import './NavBar.css'
import { useAuth } from '../context/Auth';  

const NavBar = () => {
  const { user, logout } = useAuth();
  console.log("User in NavBar:", user); // Log the user state to check if it's being received correctly
  return (
    <nav className="navbar">
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/contact">Contact</NavLink>
      <NavLink to="/projects">Projects</NavLink>
       <NavLink to="/users">Users</NavLink>
       {
        user ? (
          <>
            <span className='welcome-message'>Welcome, {user.username}</span> 
            <NavLink to="/logout" onClick={logout}>
              Logout
            </NavLink>
          </>
        ) : (
          <NavLink to="/login">Login</NavLink>
        )
          
       }
    </nav>
  )
}

export default NavBar
