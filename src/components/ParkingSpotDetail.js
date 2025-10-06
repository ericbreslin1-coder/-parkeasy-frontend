import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { parkingAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import ReviewForm from './ReviewForm';
import ReviewList from './ReviewList';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './ParkingSpotDetail.css';

// Fix default marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

const ParkingSpotDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [spot, setSpot] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reviewRefresh, setReviewRefresh] = useState(0);

  useEffect(() => {
    fetchSpot();
  }, [id]);

  const fetchSpot = async () => {
    try {
      setLoading(true);
      const response = await parkingAPI.getAllSpots();
      const foundSpot = response.data.find((s) => s.id === parseInt(id));
      if (foundSpot) {
        setSpot(foundSpot);
      } else {
        setError('Parking spot not found');
      }
    } catch (err) {
      setError('Failed to load parking spot');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this parking spot?')) {
      try {
        await parkingAPI.deleteSpot(id);
        navigate('/parking');
      } catch (err) {
        alert('Failed to delete parking spot');
      }
    }
  };

  const handleEdit = () => {
    navigate(`/parking/edit/${id}`, { state: { spot } });
  };

  const handleReviewAdded = () => {
    setReviewRefresh((prev) => prev + 1);
  };

  if (loading) {
    return <div className="loading">Loading parking spot...</div>;
  }

  if (error || !spot) {
    return (
      <div className="error-container">
        <div className="error-message">{error || 'Parking spot not found'}</div>
        <button className="btn-primary" onClick={() => navigate('/parking')}>
          Back to Parking Spots
        </button>
      </div>
    );
  }

  const isOwner = user && user.id === spot.user_id;

  return (
    <div className="spot-detail-container">
      <div className="spot-detail-header">
        <button className="btn-back" onClick={() => navigate('/parking')}>
          ← Back to All Spots
        </button>
      </div>

      <div className="spot-detail-content">
        <div className="spot-info-section">
          <h1>{spot.title || spot.name}</h1>

          <div className="spot-details">
            <div className="detail-item">
              <strong>Location:</strong> {spot.location || spot.address}
            </div>
            {spot.description && (
              <div className="detail-item">
                <strong>Description:</strong> {spot.description}
              </div>
            )}
            {spot.price && (
              <div className="detail-item price-highlight">
                <strong>Price:</strong> ${spot.price}/hour
              </div>
            )}
            <div className="detail-item">
              <strong>Status:</strong>{' '}
              <span className={spot.available ? 'available' : 'unavailable'}>
                {spot.available ? 'Available' : 'Not Available'}
              </span>
            </div>
          </div>

          {isOwner && (
            <div className="owner-actions">
              <button className="btn-edit" onClick={handleEdit}>
                Edit Spot
              </button>
              <button className="btn-delete" onClick={handleDelete}>
                Delete Spot
              </button>
            </div>
          )}

          {spot.latitude && spot.longitude && (
            <div className="spot-map">
              <h3>Location on Map</h3>
              <MapContainer
                center={[spot.latitude, spot.longitude]}
                zoom={15}
                style={{ height: '300px', width: '100%' }}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={[spot.latitude, spot.longitude]}>
                  <Popup>{spot.title || spot.name}</Popup>
                </Marker>
              </MapContainer>
            </div>
          )}
        </div>

        <div className="reviews-section">
          <ReviewList spotId={id} refreshTrigger={reviewRefresh} />
          <ReviewForm spotId={id} onReviewAdded={handleReviewAdded} />
        </div>
      </div>
    </div>
  );
};

export default ParkingSpotDetail;
