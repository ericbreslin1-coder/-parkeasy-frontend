import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="home-container">
      <div className="hero-section">
        <h1>Welcome to ParkEasy</h1>
        <p className="hero-subtitle">
          Find and manage parking spots with ease
        </p>
        <div className="hero-actions">
          <Link to="/parking" className="btn-hero-primary">
            Browse Parking Spots
          </Link>
          {!isAuthenticated && (
            <Link to="/register" className="btn-hero-secondary">
              Get Started
            </Link>
          )}
        </div>
      </div>
      <div className="features-section">
        <h2>Why Choose ParkEasy?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>Easy to Use</h3>
            <p>Simple interface to find and book parking spots quickly</p>
          </div>
          <div className="feature-card">
            <h3>Manage Your Spots</h3>
            <p>List and manage your own parking spots with ease</p>
          </div>
          <div className="feature-card">
            <h3>Secure</h3>
            <p>Your data is protected with industry-standard security</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
