import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          ParkEasy
        </Link>
        <div className="navbar-menu">
          <Link to="/parking" className="navbar-link">
            Parking Spots
          </Link>
          {isAuthenticated ? (
            <>
              {user?.is_admin && (
                <Link to="/admin" className="navbar-link admin-link">
                  Admin
                </Link>
              )}
              <span className="navbar-user">Welcome, {user?.name}</span>
              <button onClick={handleLogout} className="navbar-button">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="navbar-link">
                Login
              </Link>
              <Link to="/register" className="navbar-button-link">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
