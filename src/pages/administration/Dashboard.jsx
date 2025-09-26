import React, { useEffect, useState } from "react";
import { Link, Route, Routes } from 'react-router-dom';
import ManageProducts from './ManageProducts';
import ManageOrders from './ManageOrders';
import ManageUsers from './ManageUsers';
import '../styles/AdminDashboard.css'

// Componente di base per la Dashboard
function AdminDashboard() {
  return (
    <div className="dashboard-container">
      <h1>Admin Dashboard</h1>
      <nav className="admin-nav">
        <ul>
          <li><Link to="/manage-users">Gestione Utenti</Link></li>
          <li><Link to="/manage-products">Gestione Prodotti</Link></li>
          <li><Link to="/manage-orders">Gestione Ordini</Link></li>
        </ul>
      </nav>
    </div>
  );
}



// Setup delle rotte per navigare tra le sezioni
function AdminApp() {
  return (
    <>

      <Routes>
        <Route path="/" element={<AdminDashboard />} />
        <Route path="/manage-users" element={<ManageUsers />} />
        <Route path="/manage-products" element={<ManageProducts />} />
        <Route path="/manage-orders" element={<ManageOrders />} />
      </Routes>
    </>
  );
}

export default AdminApp;
