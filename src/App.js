import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Login from './components/Login';
import Register from './components/Register';
import ParkingList from './components/ParkingList';
import ParkingSpotForm from './components/ParkingSpotForm';
import ParkingSpotDetail from './components/ParkingSpotDetail';
import AdminDashboard from './components/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/parking" element={<ParkingList />} />
            <Route path="/parking/:id" element={<ParkingSpotDetail />} />
            <Route
              path="/parking/new"
              element={
                <ProtectedRoute>
                  <ParkingSpotForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="/parking/edit/:id"
              element={
                <ProtectedRoute>
                  <ParkingSpotForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin"
              element={
                <AdminRoute>
                  <AdminDashboard />
                </AdminRoute>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
