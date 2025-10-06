import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { parkingAPI } from '../services/api';
import './ParkingForm.css';

const ParkingSpotForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const isEditMode = !!id;

  const [formData, setFormData] = useState({
    title: '',
    location: '',
    description: '',
    price: '',
    available: true,
    latitude: '',
    longitude: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEditMode && location.state?.spot) {
      const spot = location.state.spot;
      setFormData({
        title: spot.title || spot.name || '',
        location: spot.location || spot.address || '',
        description: spot.description || '',
        price: spot.price || '',
        available: spot.available !== undefined ? spot.available : true,
        latitude: spot.latitude || '',
        longitude: spot.longitude || '',
      });
    }
  }, [isEditMode, location.state]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isEditMode) {
        await parkingAPI.updateSpot(id, formData);
      } else {
        await parkingAPI.createSpot(formData);
      }
      navigate('/parking');
    } catch (err) {
      setError(
        err.response?.data?.message ||
          `Failed to ${isEditMode ? 'update' : 'create'} parking spot`
      );
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h2>{isEditMode ? 'Edit Parking Spot' : 'Add New Parking Spot'}</h2>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title/Name *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="e.g., Downtown Parking Spot"
            />
          </div>
          <div className="form-group">
            <label>Location/Address *</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              placeholder="e.g., 123 Main St, City"
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Additional details about the parking spot..."
              rows="4"
            />
          </div>
          <div className="form-group">
            <label>Price per Hour ($)</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              min="0"
              step="0.01"
              placeholder="5.00"
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Latitude</label>
              <input
                type="number"
                name="latitude"
                value={formData.latitude}
                onChange={handleChange}
                step="any"
                placeholder="44.9778"
              />
            </div>
            <div className="form-group">
              <label>Longitude</label>
              <input
                type="number"
                name="longitude"
                value={formData.longitude}
                onChange={handleChange}
                step="any"
                placeholder="-93.2650"
              />
            </div>
          </div>
          <p className="help-text">
            Tip: Use <a href="https://www.latlong.net/" target="_blank" rel="noopener noreferrer">LatLong.net</a> to find coordinates for your address
          </p>
          <div className="form-group checkbox-group">
            <label>
              <input
                type="checkbox"
                name="available"
                checked={formData.available}
                onChange={handleChange}
              />
              Available for booking
            </label>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading
                ? isEditMode
                  ? 'Updating...'
                  : 'Creating...'
                : isEditMode
                ? 'Update Spot'
                : 'Create Spot'}
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => navigate('/parking')}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ParkingSpotForm;
