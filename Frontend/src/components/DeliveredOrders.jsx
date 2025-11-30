import React, { useEffect, useState } from "react";
import axios from "axios";

export default function DeliveredOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/orders/delivered")
      .then((res) => setOrders(res.data))
      .catch((err) => console.error("Delivered fetch error:", err));
  }, []);

  return (
    <div className="admin-container">
      <h2>Delivered Orders</h2>

      <div className="admin-list">
        {orders.length === 0 && <p>No delivered orders yet.</p>}

        {orders.map((order) => (
          <div key={order._id} className="admin-card">
            <h3>Order #{order._id}</h3>
            <p><b>User:</b> {order.userId}</p>
            <p><b>Total:</b> ₹{order.total}</p>
            <p><b>Date:</b> {new Date(order.updatedAt).toLocaleString()}</p>

            <span className="status-badge" style={{ background: "#4caf50" }}>
              Delivered
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
