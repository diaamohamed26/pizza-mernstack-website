import React from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./Sidebar";
import AdminNavbar from "./Topbar";
import DashboardHome from "./DashboardHome";
import Orders from "./Orders";
import Products from "./Products";
import Users from "./Users";

const AdminDashboard = () => {
  return (
    <div className="flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 ml-64 flex flex-col">
        {/* Topbar */}
        <AdminNavbar />

        {/* Page Content */}
        <main className="pt-20 p-6 bg-gray-50 min-h-screen">
          <Routes>
            <Route path="/" element={<DashboardHome />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/products" element={<Products />} />
            <Route path="/users" element={<Users />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
