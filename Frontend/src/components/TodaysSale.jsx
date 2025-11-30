import React, { useEffect, useState } from "react";
import axios from "axios";

export default function TodaysSale() {
  const [data, setData] = useState({ totalSale: 0, count: 0, sales: [] });

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/orders/todaysale")
      .then((res) => setData(res.data))
      .catch((err) => console.error("Today's sale fetch error:", err));
  }, []);

  return (
    <div className="admin-container">
      <h2>Today’s Sales</h2>

      <h3>Total Sale: ₹{data.totalSale}</h3>
      <h4>Delivered Orders: {data.count}</h4>

      <div className="admin-list">
        {data.sales.map((order) => (
          <div key={order._id} className="admin-card">
            <h3>Order #{order._id}</h3>
            <p><b>Total:</b> ₹{order.total}</p>
            <p><b>Date:</b> {new Date(order.updatedAt).toLocaleString()}</p>
          </div>
        ))}

        {data.sales.length === 0 && <p>No orders delivered today.</p>}
      </div>
    </div>
  );
}
