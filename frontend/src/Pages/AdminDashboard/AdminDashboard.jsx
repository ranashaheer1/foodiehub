import React, { useState, useEffect } from "react";
import "./AdminDashboard.css";
import API from "../../api/axios";

const emptyForm = { name: "", category: "", price: "", image: "", status: "Active" };

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("foods");
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  // Orders — ab backend se aayenge
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);

  const fetchFoods = async () => {
    try {
      const res = await API.get("/foods/all");
      if (res.data.success) {
        setFoods(res.data.foods);
      }
    } catch (err) {
      console.error("Failed to load foods:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await API.get("/orders/all");
      if (res.data.success) {
        setOrders(res.data.orders);
      }
    } catch (err) {
      console.error("Failed to load orders:", err);
    } finally {
      setOrdersLoading(false);
    }
  };

  useEffect(() => {
    fetchFoods();
    fetchOrders();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddClick = () => {
    setFormData(emptyForm);
    setEditingId(null);
    setShowForm(true);
  };

  const handleEditClick = (food) => {
    setFormData({
      name: food.name,
      category: food.category,
      price: food.price,
      image: food.image || "",
      status: food.status,
    });
    setEditingId(food.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;

    try {
      await API.delete(`/foods/${id}`);
      fetchFoods();
    } catch (err) {
      alert("Failed to delete item");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await API.put(`/foods/${editingId}`, formData);
      } else {
        await API.post("/foods", formData);
      }

      setShowForm(false);
      setFormData(emptyForm);
      setEditingId(null);
      fetchFoods();
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    // UI turant update karen (optimistic update)
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );

    try {
      const res = await API.put(`/orders/${orderId}/status`, { status: newStatus });
      if (!res.data.success) {
        alert("Failed to update status");
        fetchOrders(); // revert agar fail ho
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update status");
      fetchOrders(); // revert agar fail ho
    }
  };

  const getOrderStatusClass = (status) => {
    if (status === "Delivered") return "status-delivered";
    if (status === "Cancelled") return "status-cancelled";
    return "status-pending";
  };

  const totalRevenue = orders.reduce((sum, o) => sum + Number(o.total), 0);

  return (
    <div className="admin-page">
      {/* SIDEBAR */}
      <aside className="admin-sidebar">
        <h2 className="admin-logo">
          🍔 Foodie<span>Hub</span>
        </h2>
        <p className="admin-role">Admin Panel</p>

        <nav className="admin-nav">
          <button
            className={activeTab === "foods" ? "active" : ""}
            onClick={() => setActiveTab("foods")}
          >
            🍽️ Manage Food
          </button>
          <button
            className={activeTab === "orders" ? "active" : ""}
            onClick={() => setActiveTab("orders")}
          >
            📦 Orders
          </button>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="admin-content">
        <div className="admin-stats">
          <div className="admin-stat-box">
            <h3>{foods.length}</h3>
            <p>Total Food Items</p>
          </div>
          <div className="admin-stat-box">
            <h3>{orders.length}</h3>
            <p>Total Orders</p>
          </div>
          <div className="admin-stat-box">
            <h3>${totalRevenue.toFixed(2)}</h3>
            <p>Total Revenue</p>
          </div>
        </div>

        {/* FOOD MANAGEMENT */}
        {activeTab === "foods" && (
          <div className="admin-section">
            <div className="admin-section-header">
              <h2>Manage Food Items</h2>
              <button className="add-food-btn" onClick={handleAddClick}>
                + Add Food
              </button>
            </div>

            {loading ? (
              <p>Loading...</p>
            ) : (
              <div className="admin-table">
                <div className="admin-table-header">
                  <span>Name</span>
                  <span>Category</span>
                  <span>Price</span>
                  <span>Status</span>
                  <span>Actions</span>
                </div>

                {foods.map((food) => (
                  <div className="admin-table-row" key={food.id}>
                    <span className="food-name">{food.name}</span>
                    <span>{food.category}</span>
                    <span>${Number(food.price).toFixed(2)}</span>
                    <span
                      className={`food-status ${
                        food.status === "Active" ? "status-active" : "status-inactive"
                      }`}
                    >
                      {food.status}
                    </span>
                    <span className="admin-actions">
                      <button className="edit-btn" onClick={() => handleEditClick(food)}>
                        ✏️
                      </button>
                      <button className="delete-btn" onClick={() => handleDelete(food.id)}>
                        🗑️
                      </button>
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ORDERS MANAGEMENT */}
        {activeTab === "orders" && (
          <div className="admin-section">
            <h2>All Orders</h2>

            {ordersLoading ? (
              <p>Loading...</p>
            ) : orders.length === 0 ? (
              <p>No orders yet.</p>
            ) : (
              <div className="admin-table orders-admin-table">
                <div className="admin-table-header orders-admin-header">
                  <span>Order ID</span>
                  <span>Customer</span>
                  <span>Total</span>
                  <span>Status</span>
                </div>

                {orders.map((order) => (
                  <div className="admin-table-row orders-admin-row" key={order.id}>
                    <span className="food-name">#{order.id}</span>
                    <span>{order.customer_name}</span>
                    <span>${Number(order.total).toFixed(2)}</span>
                    <span>
                      <select
                        className={`food-status ${getOrderStatusClass(order.status)}`}
                        value={order.status || "Pending"}
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Preparing">Preparing</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* ADD / EDIT FOOD MODAL */}
      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h3>{editingId ? "Edit Food Item" : "Add New Food Item"}</h3>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Food Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter food name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Category</label>
                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  placeholder="E.g. Pizza, Burger, Dessert"
                  required
                />
              </div>

              <div className="form-group">
                <label>Price ($)</label>
                <input
                  type="number"
                  step="0.01"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="0.00"
                  required
                />
              </div>

              <div className="form-group">
                <label>Image Path</label>
                <input
                  type="text"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="/assets/menu-burger.jpg"
                />
              </div>

              <div className="form-group">
                <label>Status</label>
                <select name="status" value={formData.status} onChange={handleChange}>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="save-btn">
                  {editingId ? "Update Item" : "Add Item"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;