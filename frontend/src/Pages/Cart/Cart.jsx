import React from "react";
import { Link } from "react-router-dom";
import "./Cart.css";
import Button from "../../components/Button/Button";
import { useCart } from "../../context/CartContext";

const Cart = () => {
  const { cartItems, increaseQty, decreaseQty, removeFromCart } = useCart();

  const subtotal = cartItems.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );
  const deliveryFee = cartItems.length > 0 ? 2.99 : 0;
  const total = subtotal + deliveryFee;

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1>Your Cart</h1>
        <p>Review your items before checkout</p>
      </div>

      {cartItems.length === 0 ? (
        <div className="cart-empty">
          <span className="empty-icon">🛒</span>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything yet.</p>
          <Link to="/">
            <Button text="Browse Menu" />
          </Link>
        </div>
      ) : (
        <div className="cart-container">
          {/* LEFT — ITEMS LIST */}
          <div className="cart-items">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} className="cart-item-image" />

                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p className="cart-item-price">${Number(item.price).toFixed(2)}</p>
                </div>

                <div className="cart-item-qty">
                  <button onClick={() => decreaseQty(item.id)}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increaseQty(item.id)}>+</button>
                </div>

                <p className="cart-item-total">
                  ${(Number(item.price) * item.quantity).toFixed(2)}
                </p>

                <button
                  className="cart-item-remove"
                  onClick={() => removeFromCart(item.id)}
                  aria-label="Remove item"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>

          {/* RIGHT — SUMMARY */}
          <div className="cart-summary">
            <h3>Order Summary</h3>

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

            <Link to="/checkout">
              <Button text="Proceed to Checkout" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;