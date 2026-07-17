import React, { useEffect, useState } from "react";
import API from "../../api/axios";
import "./MyOrders.css";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMyOrders = async () => {
    try {
      const res = await API.get("/orders/my-orders");

      if (res.data.success) {
        setOrders(res.data.orders);
      }
    } catch (err) {
      console.error("Failed to load orders:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyOrders();
  }, []);

  const getStatusClass = (status) => {
    if (status === "Delivered") return "delivered";
    if (status === "Cancelled") return "cancelled";
    if (status === "Preparing") return "preparing";
    if (status === "Ready") return "ready";

    return "pending";
  };

  if (loading) {
    return (
      <div className="my-orders-page">
        <h2>Loading your orders...</h2>
      </div>
    );
  }

  return (
    <div className="my-orders-page">

      <div className="my-orders-header">
        <h1>My Orders</h1>
        <p>Track and manage your food orders</p>
      </div>

      {orders.length === 0 ? (
        <div className="no-orders">
          <h2>No Orders Yet 🍔</h2>
          <p>You have not placed any order yet.</p>
        </div>
      ) : (
        <div className="orders-list">

          {orders.map((order) => (

            <div className="order-card" key={order.id}>

              <div className="order-card-header">

                <div>
                  <h2>Order #{order.id}</h2>

                  <p>
                    {new Date(order.created_at).toLocaleDateString()}
                  </p>
                </div>

                <span
                  className={`order-status ${getStatusClass(
                    order.status
                  )}`}
                >
                  {order.status || "Pending"}
                </span>

              </div>

              <div className="order-items">

                {order.items &&
                  order.items.map((item) => (

                    <div
                      className="order-item"
                      key={item.id}
                    >

                      <div>
                        <h3>
                          {item.food_name}
                        </h3>

                        <p>
                          Quantity: {item.quantity}
                        </p>
                      </div>

                      <strong>
                        $
                        {(
                          Number(item.price) *
                          Number(item.quantity)
                        ).toFixed(2)}
                      </strong>

                    </div>

                  ))}

              </div>

              <div className="order-details">

                <p>
                  <strong>Delivery Address:</strong>{" "}
                  {order.address}, {order.city}
                </p>

                <p>
                  <strong>Payment:</strong>{" "}
                  {order.payment_method}
                </p>

              </div>

              <div className="order-total">

                <span>Total</span>

                <strong>
                  ${Number(order.total).toFixed(2)}
                </strong>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
};

export default MyOrders;