import React, { useEffect, useState } from "react";
import axios from "axios";
import "./OrderHistory.css";

export default function OrderHistory({ userId }) {
  const [orders, setOrders] = useState([]);

  // Load user orders
  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/orders/history/${userId}`)
      .then((res) => setOrders(res.data))
      .catch((err) => console.error("Order load error:", err));
  }, [userId]);

  // Update status logic
  const updateStatus = async (id, newStatus) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/orders/status/${id}`,
        { status: newStatus }
      );

      // CANCEL → permanently delete
      if (newStatus === "Cancelled") {
        setOrders((prev) => prev.filter((o) => o._id !== id));
        return;
      }

      // DELIVERED → add revenue + permanently delete
      if (newStatus === "Delivered") {
        setOrders((prev) => prev.filter((o) => o._id !== id));
        return;
      }

      // SHIPPED → update only
      setOrders((prev) =>
        prev.map((o) =>
          o._id === id ? { ...o, status: newStatus } : o
        )
      );
    } catch (err) {
      console.error("Status update error:", err);
    }
  };

  return (
    <div className="orders-container">
      <h2 className="orders-title">My Orders</h2>

      {orders.length === 0 ? (
        <p style={{ textAlign: "center", color: "#777" }}>
          No orders found
        </p>
      ) : null}

      {orders.map((order) => (
        <div key={order._id} className="order-card">

          {/* Header */}
          <div className="order-header">
            <span className="order-id">Order #{order._id}</span>
            <span>{new Date(order.createdAt).toLocaleString()}</span>
          </div>

          {/* Items */}
          <div className="order-items">
            {order.items.map((item, index) => (
              <div key={index} className="order-item-card">
                <img src={item.image} alt="" />
                <div>
                  <p>{item.name}</p>
                  <p>Qty: {item.quantity}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Status */}
          <p className="order-status">
            Status: <b>{order.status}</b>
          </p>

          {/* Action Buttons */}
          <div className="status-actions">
            <button onClick={() => updateStatus(order._id, "Shipped")}>
              Shipped
            </button>

            <button onClick={() => updateStatus(order._id, "Delivered")}>
              Delivered
            </button>

            <button onClick={() => updateStatus(order._id, "Cancelled")}>
              Cancel
            </button>
          </div>

          {/* Total */}
          <p className="order-total">Total: ₹{order.total}</p>
        </div>
      ))}
    </div>
  );
}
