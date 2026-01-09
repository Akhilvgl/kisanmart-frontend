import React from 'react'
import { Routes, Route } from "react-router-dom";
import Login from "./auth/Login";
import Register from "./auth/Register";
import UserDashboard from "./dashboards/UserDashboard";
import FarmerDashboard from "./dashboards/FarmerDashboard";
import AdminDashboard from "./dashboards/AdminDashboard";
import './App.css'
import ProtectedRoute from './routes/ProtectedRoute';
import MyOrders from "./orders/MyOrders";
import FarmerOrders from "./orders/FarmerOrders";
import AdminFarmers from "./admin/AdminFarmers";
import AdminProducts from "./admin/AdminProducts";
import AdminOrders from "./admin/AdminOrders";


function App() {
  
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/user/dashboard" element={
          <ProtectedRoute allowedRoles={["USER"]}>
            <UserDashboard />
          </ProtectedRoute>
      } />


      <Route path="/user/orders" element={
        <ProtectedRoute allowedRoles={["USER"]}>
            <MyOrders />
          </ProtectedRoute>
      }/>

      <Route path="/farmer/dashboard" element={
          <ProtectedRoute allowedRoles={["FARMER"]}>
            <FarmerDashboard />
          </ProtectedRoute>
      }/>

      <Route path="/farmer/orders" element={
        <ProtectedRoute allowedRoles={["FARMER"]}>
            <FarmerOrders />
          </ProtectedRoute>
      }/>


      <Route path="/admin/dashboard" element={
        <ProtectedRoute allowedRoles={["ADMIN"]}>
            <AdminDashboard />
          </ProtectedRoute>
      } />


      <Route path="/admin/farmers" element={
        <ProtectedRoute allowedRoles={["ADMIN"]}>
            <AdminFarmers />
          </ProtectedRoute>
      } />


      <Route path="/admin/products" element={
        <ProtectedRoute allowedRoles={["ADMIN"]}>
            <AdminProducts />
          </ProtectedRoute>
      } />


      <Route path="/admin/orders" element={
        <ProtectedRoute allowedRoles={["ADMIN"]}>
            <AdminOrders />
          </ProtectedRoute>
      } />
    </Routes>
      
  );
}

export default App
