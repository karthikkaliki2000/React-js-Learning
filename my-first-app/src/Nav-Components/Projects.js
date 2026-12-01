import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

const Projects = () => {
  const navStyles = {
    display: 'flex',
    gap: '12px',
    padding: '12px 16px',
    backgroundColor: '#f4f6f8',
    borderRadius: '8px',
    marginBottom: '20px',
  };

  const linkStyles = ({ isActive }) => ({
    textDecoration: 'none',
    padding: '8px 16px',
    borderRadius: '6px',
    fontWeight: isActive ? '600' : '400',
    color: isActive ? '#004085' : '#333333',
    backgroundColor: isActive ? 'lightblue' : 'transparent',
    transition: 'background-color 0.2s ease',
  });

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1 style={{ marginBottom: '16px', color: '#222' }}>Projects</h1>
      
      <nav style={navStyles}>
        <NavLink to="new-projects" style={linkStyles}>
          New Projects
        </NavLink>
        <NavLink to="featured-projects" style={linkStyles}>
          Featured Projects
        </NavLink>
      </nav>

      <Outlet/>
    </div>
  );
};

export default Projects;
