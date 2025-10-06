import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { parkingAPI } from '../services/api';
import './ParkingMap.css';

// Fix default marker icon issue with Leaflet in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

// Custom icon for available spots
const availableIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Custom icon for unavailable spots
const unavailableIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Component to handle map bounds
function MapBounds({ spots }) {
  const map = useMap();

  useEffect(() => {
    if (spots.length > 0) {
      const validSpots = spots.filter(spot => spot.latitude && spot.longitude);
      if (validSpots.length > 0) {
        const bounds = validSpots.map(spot => [spot.latitude, spot.longitude]);
        map.fitBounds(bounds, { padding: [50, 50] });
      }
    }
  }, [spots, map]);

  return null;
}

const ParkingMap = () => {
  const [spots, setSpots] = useState([]);
  const [loading, setLoading] = useState(true);
  // Minneapolis, MN coordinates as default center
  const [center] = useState([44.9778, -93.2650]);

  useEffect(() => {
    fetchSpots();
  }, []);

  const fetchSpots = async () => {
    try {
      const response = await parkingAPI.getAllSpots();
      setSpots(response.data);
    } catch (err) {
      console.error('Failed to load parking spots', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="map-loading">Loading map...</div>;
  }

  return (
    <div className="map-container">
      <MapContainer
        center={center}
        zoom={13}
        style={{ height: '500px', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {spots.filter(spot => spot.latitude && spot.longitude).map((spot) => (
          <Marker
            key={spot.id}
            position={[spot.latitude, spot.longitude]}
            icon={spot.available ? availableIcon : unavailableIcon}
          >
            <Popup>
              <div className="map-popup">
                <h3>{spot.title || spot.name}</h3>
                <p><strong>Location:</strong> {spot.location || spot.address}</p>
                {spot.price && <p><strong>Price:</strong> ${spot.price}/hour</p>}
                <p className={spot.available ? 'available' : 'unavailable'}>
                  {spot.available ? 'Available' : 'Not Available'}
                </p>
                {spot.description && <p>{spot.description}</p>}
              </div>
            </Popup>
          </Marker>
        ))}

        <MapBounds spots={spots} />
      </MapContainer>
    </div>
  );
};

export default ParkingMap;
