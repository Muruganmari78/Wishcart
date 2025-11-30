import React, { useEffect, useState } from "react";
import axios from "axios";
import "./adminDashboard.css";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    pendingOrders: 0,
    deliveredOrders: 0,
    todaysSales: 0
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 1. All Orders
        const ordersRes = await axios.get("http://localhost:5000/api/orders");
        const orders = ordersRes.data;

        // 2. Delivered Orders
        const deliveredRes = await axios.get(
          "http://localhost:5000/api/orders/delivered"
        );
        const deliveredOrders = deliveredRes.data.length;

        // 3. Today's Sale
        const todayRes = await axios.get(
          "http://localhost:5000/api/orders/todaysale"
        );
        const todaysSales = todayRes.data.totalSale;

        // 4. Total Revenue
        const revenueRes = await axios.get("http://localhost:5000/api/revenue");
        const totalRevenue = revenueRes.data.totalRevenue;

        // Calculate Pending Orders
        const pendingOrders = orders.filter(
          (o) => o.status === "Pending"
        ).length;

        setStats({
          totalRevenue,
          totalOrders: orders.length,
          pendingOrders,
          deliveredOrders,
          todaysSales
        });
      } catch (error) {
        console.error("Dashboard Fetch Error:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="dashboard-container">
      <h1>Admin Dashboard</h1>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>Total Revenue</h3>
          <p className="value">₹{stats.totalRevenue}</p>
        </div>

        <div className="dashboard-card">
          <h3>Total Orders</h3>
          <p className="value">{stats.totalOrders}</p>
        </div>

        <div className="dashboard-card">
          <h3>Pending Orders</h3>
          <p className="value">{stats.pendingOrders}</p>
        </div>

        <div className="dashboard-card">
          <h3>Delivered Orders</h3>
          <p className="value">{stats.deliveredOrders}</p>
        </div>

        <div className="dashboard-card">
          <h3>Today's Sales</h3>
          <p className="value">₹{stats.todaysSales}</p>
        </div>
      </div>
    </div>
  );
}
