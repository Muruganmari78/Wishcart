import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import axios from "axios";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Cart from "./components/cart";
import "./App.css";
import OrderHistory from "./components/OrderHistory";
import OrderDetails from "./components/OrderDetail";
import DeliveredOrders from "./components/DeliveredOrders";
import TodaysSale from "./components/TodaysSale";
import AdminPanel from "./components/AdminPanel";
import AdminDashboard from "./AdminDashboard";

function App() {
  const [cart, setCart] = useState([]);
  const userId = "68c96f92881f75c4a9b6fef4";

  // Load cart
  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/cart/${userId}`)
      .then((res) => setCart(res.data.items || []))
      .catch((err) => console.log("Cart load failed:", err.message));
  }, []);

  // Add to cart
  const addToCart = (product) => {
    const finalProduct = {
      productId: product._id.toString(),
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    };

    setCart((prev) => {
      const exists = prev.find((i) => i.productId === product._id.toString());
      if (exists) {
        return prev.map((i) =>
          i.productId === product._id.toString()
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, finalProduct];
    });

    axios.post(`http://localhost:5000/api/cart/${userId}`, finalProduct);
  };

  // Remove one item
  const removeFromCart = (productId) => {
    const id = productId.toString();
    setCart((prev) => prev.filter((i) => i.productId !== id));
    axios.delete(`http://localhost:5000/api/cart/${userId}/${id}`);
  };

  // Remove all
  const removeFromCartAll = () => {
    setCart([]);
    axios.delete(`http://localhost:5000/api/cart/${userId}`);
  };

  return (
    <Router>
      <Navbar cart={cart} />

      <Routes>
        <Route path="/" element={<ProductList addToCart={addToCart} />} />

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              removeFromCart={removeFromCart}
              removeFromCartAll={removeFromCartAll}
              userId={userId}
            />
          }
        />
        <Route path="/orders" element={<OrderHistory userId={userId} />} />
        <Route path="/orders/:id" element={<OrderDetails />} />
        <Route path="/admin/delivered" element={<DeliveredOrders />} />
        <Route path="/admin/todaysale" element={<TodaysSale />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
