import React, { useState } from "react";
import axios from "axios";
import "./cart.css";

function Cart({ cart, removeFromCart, removeFromCartAll, userId }) {
  const [showCheckout, setShowCheckout] = useState(false);
  const [formData, setFormData] = useState({ name: "", address: "", phone: "" });
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const isPhoneValid = (phone) => /^[0-9]{10}$/.test(phone);
  const isNameValid = (name) => name.trim().length >= 2;
  const isAddressValid = (address) => address.trim().length >= 5;

  const isFormValid = () =>
    isNameValid(formData.name) &&
    isAddressValid(formData.address) &&
    isPhoneValid(formData.phone);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrorMessage("");
  };

  const handlePhoneChange = (e) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 10);
    setFormData({ ...formData, phone: digits });
    setErrorMessage("");
  };

  const showSuccess = (text) => {
    setSuccessMessage(text);
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const showError = (text) => {
    setErrorMessage(text);
    setTimeout(() => setErrorMessage(""), 3000);
  };

  const handleOrder = async (e) => {
    e.preventDefault();

    if (!cart.length) return showError("Your cart is empty.");

    const payload = {
      userId,
      items: cart.map((item) => ({
        productId: item.productId,
        name: item.name,
        price: item.price,
        image: item.image,
        quantity: item.quantity,
      })),
      shipping: {
        name: formData.name.trim(),
        address: formData.address.trim(),
        phone: "+91" + formData.phone,
      },
      total,
    };

    try {
      await axios.post("http://localhost:5000/api/orders", payload);
      showSuccess("Order Placed Successfully!");

      setTimeout(() => {
        removeFromCartAll();
        setShowCheckout(false);
        setFormData({ name: "", address: "", phone: "" });
      }, 1200);
    } catch (err) {
      console.error(err);
      showError("Failed to place order. Try again.");
    }
  };

  return (
    <div className="cart-container">
      {successMessage && <div className="success-box fade-in-out">{successMessage}</div>}
      {!successMessage && errorMessage && <div className="error-box">{errorMessage}</div>}

      <h2 className="cart-title">My Cart</h2>

      {cart.length === 0 ? (
        <h2 className="empty-cart">Your cart is empty</h2>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item) => (
              <div key={item.productId} className="cart-card">
                <img src={item.image} alt={item.name} className="cart-img" />
                <div className="cart-details">
                  <h3>{item.name}</h3>
                  <p>₹{item.price} × {item.quantity}</p>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.productId)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Total: <span>₹{total}</span></h3>
            {!showCheckout && (
              <button className="buy-btn" onClick={() => setShowCheckout(true)}>
                Buy Now
              </button>
            )}
          </div>
        </>
      )}

      {showCheckout && cart.length > 0 && (
        <form className="checkout-form" onSubmit={handleOrder}>
          <h1>Shipping Address</h1>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleInputChange}
            required
          />

          <textarea
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleInputChange}
            required
          />

          <label className="phone-label">Mobile number</label>
          <div className="phone-container">
            <span className="phone-prefix">+91</span>
            <input
              type="text"
              name="phone"
              className="phone-input"
              placeholder="9876543210"
              value={formData.phone}
              onChange={handlePhoneChange}
              maxLength="10"
              required
            />
          </div>

          {!isPhoneValid(formData.phone) && formData.phone.length > 0 && (
            <div className="small-error">Phone must be 10 digits</div>
          )}

          <button
            type="submit"
            className="place-btn"
            disabled={!isFormValid()}
          >
            Place Order
          </button>
        </form>
      )}
    </div>
  );
}

export default Cart;
