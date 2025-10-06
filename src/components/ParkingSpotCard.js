import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './ParkingList.css';

const ParkingSpotCard = ({ spot, onDelete, onUpdate }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const isOwner = user && user.id === spot.user_id;

  const handleEdit = () => {
    navigate(`/parking/edit/${spot.id}`, { state: { spot } });
  };

  const handleViewDetails = () => {
    navigate(`/parking/${spot.id}`);
  };

  return (
    <div className="parking-card" onClick={handleViewDetails}>
      <h3>{spot.title || spot.name}</h3>
      <div className="parking-details">
        <p>
          <strong>Location:</strong> {spot.location || spot.address}
        </p>
        {spot.description && (
          <p>
            <strong>Description:</strong> {spot.description}
          </p>
        )}
        {spot.price && (
          <p className="price">
            <strong>Price:</strong> ${spot.price}/hour
          </p>
        )}
        {spot.available !== undefined && (
          <p className={spot.available ? 'available' : 'unavailable'}>
            {spot.available ? 'Available' : 'Not Available'}
          </p>
        )}
      </div>
      {isOwner && (
        <div className="card-actions" onClick={(e) => e.stopPropagation()}>
          <button className="btn-edit" onClick={handleEdit}>
            Edit
          </button>
          <button className="btn-delete" onClick={() => onDelete(spot.id)}>
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default ParkingSpotCard;
