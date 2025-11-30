import React, { useEffect, useState } from "react";
import axios from "axios";
import "./admin.css";

export default function AdminPanel() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/orders")
      .then((res) => setOrders(res.data))
      .catch((err) => console.error("Admin fetch error:", err));
  }, []);

  const updateStatus = async (id, newStatus) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/orders/status/${id}`,
        { status: newStatus }
      );

      setOrders((prev) =>
        prev.map((order) =>
          order._id === id ? { ...order, status: newStatus } : order
        )
      );

      alert("Status updated successfully");
    } catch (err) {
      console.error("Update error:", err);
    }
  };

  const statusColors = {
    Pending: "#ff9800",
    Shipped: "#2196f3",
    "Out for Delivery": "#9c27b0",
    Delivered: "#4caf50",
  };

  return (
    <div className="admin-container">
      <h2>Admin Panel - Manage Orders</h2>

      <div className="admin-list">
        {orders.map((order) => (
          <div key={order._id} className="admin-card">
            <h3>Order #{order._id}</h3>

            <p><b>User:</b> {order.userId}</p>
            <p><b>Total:</b> ₹{order.total}</p>

            <p>
              <b>Status:</b>{" "}
              <span
                className="status-badge"
                style={{ background: statusColors[order.status] }}
              >
                {order.status}
              </span>
            </p>

            <select
              className="status-select"
              value={order.status}
              onChange={(e) => updateStatus(order._id, e.target.value)}
            >
              <option value="Pending">Pending</option>
              <option value="Shipped">Shipped</option>
              <option value="Out for Delivery">Out for Delivery</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}
