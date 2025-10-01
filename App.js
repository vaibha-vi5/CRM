import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Register from './components/Register';
import ClientDashboard from './components/ClientDashboard';
import ManagerDashboard from './components/ManagerDashboard';
import ProductList from './components/ProductList';
import ClientOrders from './components/ClientOrders'; // ✅ Import ClientOrders

function App() {
  // Track logged-in user with state
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('crm_user')));

  // Update state if localStorage changes (optional but safe)
  useEffect(() => {
    const handleStorageChange = () => {
      setUser(JSON.parse(localStorage.getItem('crm_user')));
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <>
      <Navbar user={user} />
      
      {/* ✅ Replace your old Routes block with this */}
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register />} />

        {/* Client Dashboard */}
        <Route
          path="/client/*"
          element={user?.role === 'client' ? <ClientDashboard /> : <Navigate to="/login" />}
        >
          <Route path="products" element={<ProductList />} />
          <Route path="orders" element={<ClientOrders />} /> {/* Orders route */}
        </Route>

        {/* Manager Dashboard */}
        <Route
          path="/manager/*"
          element={user?.role === 'manager' ? <ManagerDashboard /> : <Navigate to="/login" />}
        />
      </Routes>
    </>
  );
}

export default App;
