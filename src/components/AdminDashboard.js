import React, { useState, useEffect } from 'react';
import { adminAPI, parkingAPI } from '../services/api';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('stats');
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [spots, setSpots] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (activeTab === 'stats') {
      fetchStats();
    } else if (activeTab === 'users') {
      fetchUsers();
    } else if (activeTab === 'spots') {
      fetchSpots();
    } else if (activeTab === 'reviews') {
      fetchReviews();
    }
  }, [activeTab]);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getStats();
      setStats(response.data);
    } catch (err) {
      console.error('Failed to load stats', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getAllUsers();
      setUsers(response.data);
    } catch (err) {
      console.error('Failed to load users', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchSpots = async () => {
    try {
      setLoading(true);
      const response = await parkingAPI.getAllSpots();
      setSpots(response.data);
    } catch (err) {
      console.error('Failed to load spots', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getAllReviews();
      setReviews(response.data);
    } catch (err) {
      console.error('Failed to load reviews', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await adminAPI.deleteUser(userId);
        setUsers(users.filter((u) => u.id !== userId));
      } catch (err) {
        alert('Failed to delete user');
      }
    }
  };

  const handleDeleteSpot = async (spotId) => {
    if (window.confirm('Are you sure you want to delete this parking spot?')) {
      try {
        await parkingAPI.deleteSpot(spotId);
        setSpots(spots.filter((s) => s.id !== spotId));
      } catch (err) {
        alert('Failed to delete spot');
      }
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        await adminAPI.deleteReview(reviewId);
        setReviews(reviews.filter((r) => r.id !== reviewId));
      } catch (err) {
        alert('Failed to delete review');
      }
    }
  };

  const renderStats = () => {
    if (!stats) return <div>Loading stats...</div>;

    return (
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Users</h3>
          <div className="stat-number">{stats.total_users || 0}</div>
        </div>
        <div className="stat-card">
          <h3>Total Parking Spots</h3>
          <div className="stat-number">{stats.total_spots || 0}</div>
        </div>
        <div className="stat-card">
          <h3>Total Reviews</h3>
          <div className="stat-number">{stats.total_reviews || 0}</div>
        </div>
        <div className="stat-card">
          <h3>Available Spots</h3>
          <div className="stat-number">{stats.available_spots || 0}</div>
        </div>
      </div>
    );
  };

  const renderUsers = () => (
    <div className="admin-table-container">
      <h2>User Management</h2>
      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Joined</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{new Date(user.created_at).toLocaleDateString()}</td>
              <td>
                <button
                  className="btn-delete-small"
                  onClick={() => handleDeleteUser(user.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderSpots = () => (
    <div className="admin-table-container">
      <h2>Parking Spot Management</h2>
      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Location</th>
            <th>Owner</th>
            <th>Price</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {spots.map((spot) => (
            <tr key={spot.id}>
              <td>{spot.id}</td>
              <td>{spot.title || spot.name}</td>
              <td>{spot.location || spot.address}</td>
              <td>{spot.user_name || `User ${spot.user_id}`}</td>
              <td>${spot.price || 'N/A'}</td>
              <td>
                <span className={spot.available ? 'status-available' : 'status-unavailable'}>
                  {spot.available ? 'Available' : 'Unavailable'}
                </span>
              </td>
              <td>
                <button
                  className="btn-delete-small"
                  onClick={() => handleDeleteSpot(spot.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderReviews = () => (
    <div className="admin-table-container">
      <h2>Review Management</h2>
      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>User</th>
            <th>Spot</th>
            <th>Rating</th>
            <th>Comment</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {reviews.map((review) => (
            <tr key={review.id}>
              <td>{review.id}</td>
              <td>{review.user_name || 'Anonymous'}</td>
              <td>{review.spot_title || `Spot ${review.spot_id}`}</td>
              <td>{'★'.repeat(review.rating)}</td>
              <td className="comment-cell">{review.comment}</td>
              <td>{new Date(review.created_at).toLocaleDateString()}</td>
              <td>
                <button
                  className="btn-delete-small"
                  onClick={() => handleDeleteReview(review.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
      </div>

      <div className="admin-tabs">
        <button
          className={activeTab === 'stats' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('stats')}
        >
          Statistics
        </button>
        <button
          className={activeTab === 'users' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('users')}
        >
          Users
        </button>
        <button
          className={activeTab === 'spots' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('spots')}
        >
          Parking Spots
        </button>
        <button
          className={activeTab === 'reviews' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('reviews')}
        >
          Reviews
        </button>
      </div>

      <div className="admin-content">
        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <>
            {activeTab === 'stats' && renderStats()}
            {activeTab === 'users' && renderUsers()}
            {activeTab === 'spots' && renderSpots()}
            {activeTab === 'reviews' && renderReviews()}
          </>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
