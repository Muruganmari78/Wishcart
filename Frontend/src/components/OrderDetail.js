import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import "../components/Order1.css";

export default function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/orders/single/${id}`)
      .then(res => setOrder(res.data))
      .catch(err => console.error("Order fetch:", err));
  }, [id]);

  if (!order) return <div style={{ padding: 20 }}>Loading…</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Order #{order._id}</h2>
      <div>Date: {new Date(order.createdAt).toLocaleString()}</div>
      <div>Total: ₹{order.total}</div>

      <h3>Items</h3>
      <ul>
        {order.items.map(i => (
          <li key={i.productId}>{i.name} × {i.quantity} — ₹{i.price}</li>
        ))}
      </ul>

      <h3>Shipping</h3>
      <div>{order.shipping.name}</div>
      <div>{order.shipping.address}</div>
      <div>{order.shipping.phone}</div>
    </div>
  );
}