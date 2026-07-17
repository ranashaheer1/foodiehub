import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./OrderSuccess.css";

const OrderSuccess = () => {
const navigate = useNavigate();

const [receipt, setReceipt] = useState(null);

useEffect(() => {
const savedOrder = localStorage.getItem("lastOrder");


if (savedOrder) {
  try {
    setReceipt(JSON.parse(savedOrder));
  } catch (error) {
    console.error("Failed to load receipt:", error);
  }
}


}, []);

if (!receipt) {
return ( <div className="order-success-page"> <div className="receipt-card"> <div className="success-icon">✓</div>


      <h1>Order Placed Successfully!</h1>

      <p className="success-message">
        Your order has been received.
      </p>

      <button
        className="home-btn"
        onClick={() => navigate("/")}
      >
        🏠 Back to Home
      </button>
    </div>
  </div>
);


}

const order = receipt.order || {};

return ( <div className="order-success-page"> <div className="receipt-card">


    <div className="success-icon">✓</div>

    <h1>Order Placed Successfully!</h1>

    <p className="success-message">
      Thank you for ordering from FoodieHub 🎉
    </p>

    <div className="receipt-divider"></div>

    <div className="receipt-header">
      <div>
        <span>Order ID</span>
        <strong>#{order.id || "N/A"}</strong>
      </div>

      <div>
        <span>Date</span>
        <strong>
          {receipt.createdAt
            ? new Date(
                receipt.createdAt
              ).toLocaleDateString()
            : "N/A"}
        </strong>
      </div>
    </div>

    <div className="receipt-divider"></div>

    <h3>Order Summary</h3>

    <div className="receipt-items">
      {(receipt.items || []).map(
        (item, index) => (
          <div
            className="receipt-item"
            key={index}
          >
            <div>
              <strong>{item.name}</strong>

              <span>
                × {item.quantity}
              </span>
            </div>

            <strong>
              $
              {(
                Number(item.price || 0) *
                Number(item.quantity || 0)
              ).toFixed(2)}
            </strong>
          </div>
        )
      )}
    </div>

    <div className="receipt-divider"></div>

    <div className="receipt-row">
      <span>Subtotal</span>

      <span>
        $
        {Number(
          receipt.subtotal || 0
        ).toFixed(2)}
      </span>
    </div>

    <div className="receipt-row">
      <span>Delivery Fee</span>

      <span>
        $
        {Number(
          receipt.deliveryFee || 0
        ).toFixed(2)}
      </span>
    </div>

    <div className="receipt-divider"></div>

    <div className="receipt-total">
      <span>Total</span>

      <strong>
        $
        {Number(
          receipt.total || 0
        ).toFixed(2)}
      </strong>
    </div>

    <div className="delivery-info">
      <h3>📍 Delivery Details</h3>

      <p>
        <strong>Name:</strong>{" "}
        {receipt.customer?.fullName ||
          "N/A"}
      </p>

      <p>
        <strong>Phone:</strong>{" "}
        {receipt.customer?.phone ||
          "N/A"}
      </p>

      <p>
        <strong>Address:</strong>{" "}
        {receipt.customer?.address ||
          "N/A"}
      </p>

      <p>
        <strong>City:</strong>{" "}
        {receipt.customer?.city ||
          "N/A"}
      </p>

      <p>
        <strong>Payment:</strong>{" "}
        {receipt.paymentMethod ===
        "cod"
          ? "Cash on Delivery"
          : "Credit / Debit Card"}
      </p>
    </div>

    <div className="receipt-actions">
      <button
        className="home-btn"
        onClick={() => navigate("/")}
      >
        🏠 Back to Home
      </button>

      <button
        className="orders-btn"
        onClick={() =>
          navigate("/dashboard")
        }
      >
        📦 View My Orders
      </button>
    </div>

  </div>
</div>


);
};

export default OrderSuccess;
