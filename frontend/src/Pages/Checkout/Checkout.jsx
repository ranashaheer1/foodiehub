import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Checkout.css";
import Button from "../../components/Button/Button";
import API from "../../api/axios";
import { useCart } from "../../context/CartContext";

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, clearCart } = useCart();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    instructions: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const subtotal = cartItems.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
  const deliveryFee = cartItems.length > 0 ? 2.99 : 0;
  const total = subtotal + deliveryFee;

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await API.post("/orders", {
        fullName: formData.fullName,
        phone: formData.phone,
        address: formData.address,
        city: formData.city,
        instructions: formData.instructions,
        paymentMethod,
        subtotal,
        deliveryFee,
        total,
        items: cartItems,
      });

      if (res.data.success) {
        clearCart();
        alert("Order placed successfully! 🎉");
        navigate("/dashboard");
      }
    } catch (err) {
      const message = err.response?.data?.message || "Failed to place order. Please try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page">
      <div className="checkout-header">
        <h1>Checkout</h1>
        <p>Complete your order details below</p>
      </div>

      {error && <div className="checkout-error">{error}</div>}

      <form className="checkout-container" onSubmit={handlePlaceOrder}>
        {/* LEFT — FORM */}
        <div className="checkout-form-section">
          {/* DELIVERY ADDRESS */}
          <div className="checkout-card">
            <h3>📍 Delivery Address</h3>

            <div className="form-row">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="text"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Street Address</label>
              <input
                type="text"
                name="address"
                placeholder="House no, street, area"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>City</label>
              <input
                type="text"
                name="city"
                placeholder="Enter your city"
                value={formData.city}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Delivery Instructions (Optional)</label>
              <textarea
                name="instructions"
                rows="3"
                placeholder="E.g. Ring the bell twice, leave at door..."
                value={formData.instructions}
                onChange={handleChange}
              ></textarea>
            </div>
          </div>

          {/* PAYMENT METHOD */}
          <div className="checkout-card">
            <h3>💳 Payment Method</h3>

            <div className="payment-options">
              <label
                className={`payment-option ${paymentMethod === "cod" ? "payment-option-active" : ""}`}
              >
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")}
                />
                <span className="payment-icon">💵</span>
                <div>
                  <h4>Cash on Delivery</h4>
                  <p>Pay when your order arrives</p>
                </div>
              </label>

              <label
                className={`payment-option ${paymentMethod === "card" ? "payment-option-active" : ""}`}
              >
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={paymentMethod === "card"}
                  onChange={() => setPaymentMethod("card")}
                />
                <span className="payment-icon">💳</span>
                <div>
                  <h4>Credit / Debit Card</h4>
                  <p>Pay securely online</p>
                </div>
              </label>
            </div>

            {paymentMethod === "card" && (
              <div className="card-details">
                <div className="form-group">
                  <label>Card Number</label>
                  <input type="text" placeholder="1234 5678 9012 3456" />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Expiry Date</label>
                    <input type="text" placeholder="MM/YY" />
                  </div>
                  <div className="form-group">
                    <label>CVV</label>
                    <input type="text" placeholder="123" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT — ORDER SUMMARY */}
        <div className="checkout-summary">
          <h3>Order Summary</h3>

          <div className="summary-items">
            {cartItems.map((item) => (
              <div className="summary-item" key={item.id}>
                <span>
                  {item.name} <b>× {item.quantity}</b>
                </span>
                <span>${(Number(item.price) * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="summary-divider"></div>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span>Delivery Fee</span>
            <span>${deliveryFee.toFixed(2)}</span>
          </div>

          <div className="summary-divider"></div>

          <div className="summary-row summary-total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <Button text={loading ? "Placing Order..." : "Place Order"} type="submit" />
        </div>
      </form>
    </div>
  );
};

export default Checkout;