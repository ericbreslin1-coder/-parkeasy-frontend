import React, { useState, useEffect } from 'react';
import { parkingAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import ParkingSpotCard from './ParkingSpotCard';
import ParkingMap from './ParkingMap';
import './ParkingList.css';

const ParkingList = () => {
  const [spots, setSpots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { isAuthenticated } = useAuth();

  const fetchSpots = async () => {
    try {
      setLoading(true);
      const response = await parkingAPI.getAllSpots();
      setSpots(response.data);
      setError('');
    } catch (err) {
      setError('Failed to load parking spots');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSpots();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this parking spot?')) {
      try {
        await parkingAPI.deleteSpot(id);
        setSpots(spots.filter((spot) => spot.id !== id));
      } catch (err) {
        alert('Failed to delete parking spot');
        console.error(err);
      }
    }
  };

  if (loading) {
    return <div className="loading">Loading parking spots...</div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div className="parking-list-container">
      <div className="parking-list-header">
        <h2>Available Parking Spots</h2>
        {isAuthenticated && (
          <button
            className="btn-primary"
            onClick={() => (window.location.href = '/parking/new')}
          >
            Add New Spot
          </button>
        )}
      </div>

      <ParkingMap />

      {spots.length === 0 ? (
        <p className="no-spots">No parking spots available at the moment.</p>
      ) : (
        <div className="parking-grid">
          {spots.map((spot) => (
            <ParkingSpotCard
              key={spot.id}
              spot={spot}
              onDelete={handleDelete}
              onUpdate={fetchSpots}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ParkingList;
