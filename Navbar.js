import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const user = JSON.parse(localStorage.getItem('crm_user'));
  return (
    <nav className="navbar">
      <span>Sourabh Enterprises</span>
      {user && (
        <>
          <span>Welcome, {user.name}</span>
          <Link to={user.role === 'manager' ? "/manager" : "/client"}>Dashboard</Link>
          <button onClick={() => { localStorage.removeItem('crm_user'); window.location.reload(); }}>Logout</button>
        </>
      )}
    </nav>
  );
}
