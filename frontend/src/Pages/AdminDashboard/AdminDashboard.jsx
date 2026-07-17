import React, { useState, useEffect } from "react";
import "./AdminDashboard.css";
import API from "../../api/axios";
import { useNavigate } from "react-router-dom";

const emptyForm = {
  name: "",
  category: "",
  price: "",
  image: "",
  status: "Active",
};

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("overview");

  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);

  const [messages, setMessages] = useState([]);
  const [messagesLoading, setMessagesLoading] = useState(true);

  const [users, setUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  // =========================
  // FETCH FOODS
  // =========================
  const fetchFoods = async () => {
    try {
      const res = await API.get("/foods/all");

      if (res.data.success) {
        setFoods(res.data.foods || []);
      }
    } catch (err) {
      console.error("Failed to load foods:", err);
      setFoods([]);
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // FETCH ORDERS
  // =========================
  const fetchOrders = async () => {
    try {
      const res = await API.get("/orders/all");

      if (res.data.success) {
        setOrders(res.data.orders || []);
      }
    } catch (err) {
      console.error("Failed to load orders:", err);
      setOrders([]);
    } finally {
      setOrdersLoading(false);
    }
  };

  // =========================
  // FETCH MESSAGES
  // =========================
  const fetchMessages = async () => {
    try {
      const res = await API.get("/contact/all");

      if (res.data.success) {
        setMessages(res.data.messages || []);
      }
    } catch (err) {
      console.error("Failed to load messages:", err);
      setMessages([]);
    } finally {
      setMessagesLoading(false);
    }
  };

  // =========================
  // FETCH USERS
  // =========================
  const fetchUsers = async () => {
    try {
      const res = await API.get("/users");

      if (res.data.success) {
        setUsers(res.data.users || []);
      }
    } catch (err) {
      console.error("Failed to load users:", err);
      setUsers([]);
    } finally {
      setUsersLoading(false);
    }
  };

  // =========================
  // LOAD ALL DATA
  // =========================
  useEffect(() => {
    fetchFoods();
    fetchOrders();
    fetchMessages();
    fetchUsers();
  }, []);

  // =========================
  // ADMIN LOGOUT
  // =========================
  const handleLogout = () => {
    // Only remove admin authentication
    // Customer login remains untouched
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");

    navigate("/admin/login");
  };

  // =========================
  // FORM CHANGE
  // =========================
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // ADD FOOD
  // =========================
  const handleAddClick = () => {
    setFormData(emptyForm);
    setEditingId(null);
    setShowForm(true);
  };

  // =========================
  // EDIT FOOD
  // =========================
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

  // =========================
  // DELETE FOOD
  // =========================
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this item?")) {
      return;
    }

    try {
      await API.delete(`/foods/${id}`);
      fetchFoods();
    } catch (err) {
      alert("Failed to delete item");
    }
  };

  // =========================
  // ADD / UPDATE FOOD
  // =========================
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
      alert(
        err.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    }
  };

  // =========================
  // UPDATE ORDER STATUS
  // =========================
  const handleStatusChange = async (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId
          ? { ...order, status: newStatus }
          : order
      )
    );

    try {
      const res = await API.put(`/orders/${orderId}/status`, {
        status: newStatus,
      });

      if (!res.data.success) {
        alert("Failed to update status");
        fetchOrders();
      }
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Failed to update order status"
      );

      fetchOrders();
    }
  };

  // =========================
  // ORDER STATUS CLASS
  // =========================
  const getOrderStatusClass = (status) => {
    if (status === "Delivered") {
      return "status-delivered";
    }

    if (status === "Cancelled") {
      return "status-cancelled";
    }

    if (status === "Preparing") {
      return "status-preparing";
    }

    return "status-pending";
  };

  // =========================
  // DASHBOARD CALCULATIONS
  // =========================
  const totalRevenue = orders.reduce(
    (sum, order) => sum + Number(order.total || 0),
    0
  );

  const pendingOrders = orders.filter(
    (order) =>
      order.status === "Pending" ||
      order.status === "Preparing"
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "Delivered"
  ).length;

  return (
    <div className="admin-page">

      {/* SIDEBAR */}
      <aside className="admin-sidebar">

        <h2 className="admin-logo">
          🍔 Foodie<span>Hub</span>
        </h2>

        <p className="admin-role">
          Admin Panel
        </p>

        <nav className="admin-nav">

          <button
            className={activeTab === "overview" ? "active" : ""}
            onClick={() => setActiveTab("overview")}
          >
            📊 Overview
          </button>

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

          <button
            className={activeTab === "messages" ? "active" : ""}
            onClick={() => setActiveTab("messages")}
          >
            💬 Messages
          </button>

          <button
            className={activeTab === "users" ? "active" : ""}
            onClick={() => setActiveTab("users")}
          >
            👥 Customers
          </button>

        </nav>

        {/* FIXED ADMIN LOGOUT */}
        <button
          className="admin-logout-btn"
          onClick={handleLogout}
        >
          🚪 Logout
        </button>

      </aside>


      {/* MAIN CONTENT */}
      <main className="admin-content">

        {/* STATS */}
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
            <h3>{users.length}</h3>
            <p>Total Customers</p>
          </div>

          <div className="admin-stat-box">
            <h3>{messages.length}</h3>
            <p>Messages</p>
          </div>

        </div>


        {/* OVERVIEW */}
        {activeTab === "overview" && (

          <div className="admin-section">

            <div className="admin-section-header">

              <div>

                <h2>
                  Dashboard Overview
                </h2>

                <p className="dashboard-welcome">
                  Welcome back, Admin 👋
                </p>

              </div>

            </div>


            {/* OVERVIEW GRID */}
            <div className="overview-grid">

              <div className="overview-card">

                <span className="overview-icon">
                  📦
                </span>

                <div>

                  <h3>
                    {orders.length}
                  </h3>

                  <p>
                    Total Orders
                  </p>

                </div>

              </div>


              <div className="overview-card">

                <span className="overview-icon">
                  ⏳
                </span>

                <div>

                  <h3>
                    {pendingOrders}
                  </h3>

                  <p>
                    Pending Orders
                  </p>

                </div>

              </div>


              <div className="overview-card">

                <span className="overview-icon">
                  👥
                </span>

                <div>

                  <h3>
                    {users.length}
                  </h3>

                  <p>
                    Customers
                  </p>

                </div>

              </div>


              <div className="overview-card">

                <span className="overview-icon">
                  💬
                </span>

                <div>

                  <h3>
                    {messages.length}
                  </h3>

                  <p>
                    Messages
                  </p>

                </div>

              </div>

            </div>


            {/* RECENT ORDERS */}
            <div className="recent-orders">

              <div className="recent-orders-header">

                <h2>
                  Recent Orders
                </h2>

                <button
                  className="view-all-btn"
                  onClick={() => setActiveTab("orders")}
                >
                  View All
                </button>

              </div>


              {ordersLoading ? (

                <p>
                  Loading orders...
                </p>

              ) : orders.length === 0 ? (

                <p>
                  No orders yet.
                </p>

              ) : (

                <div className="admin-table">

                  <div className="admin-table-header orders-admin-header">

                    <span>
                      Order ID
                    </span>

                    <span>
                      Customer
                    </span>

                    <span>
                      Total
                    </span>

                    <span>
                      Status
                    </span>

                  </div>


                  {orders.slice(0, 5).map((order) => (

                    <div
                      className="admin-table-row orders-admin-row"
                      key={order.id}
                    >

                      <span className="food-name">
                        #{order.id}
                      </span>

                      <span>
                        {order.customer_name}
                      </span>

                      <span>
                        ${Number(order.total || 0).toFixed(2)}
                      </span>

                      <span
                        className={`food-status ${getOrderStatusClass(
                          order.status
                        )}`}
                      >
                        {order.status || "Pending"}
                      </span>

                    </div>

                  ))}

                </div>

              )}

            </div>

          </div>

        )}


        {/* FOOD MANAGEMENT */}
        {activeTab === "foods" && (

          <div className="admin-section">

            <div className="admin-section-header">

              <h2>
                Manage Food Items
              </h2>

              <button
                className="add-food-btn"
                onClick={handleAddClick}
              >
                + Add Food
              </button>

            </div>


            {loading ? (

              <p>
                Loading...
              </p>

            ) : foods.length === 0 ? (

              <p>
                No food items found.
              </p>

            ) : (

              <div className="admin-table">

                <div className="admin-table-header">

                  <span>
                    Name
                  </span>

                  <span>
                    Category
                  </span>

                  <span>
                    Price
                  </span>

                  <span>
                    Status
                  </span>

                  <span>
                    Actions
                  </span>

                </div>


                {foods.map((food) => (

                  <div
                    className="admin-table-row"
                    key={food.id}
                  >

                    <span className="food-name">
                      {food.name}
                    </span>

                    <span>
                      {food.category}
                    </span>

                    <span>
                      ${Number(food.price || 0).toFixed(2)}
                    </span>

                    <span
                      className={`food-status ${
                        food.status === "Active"
                          ? "status-active"
                          : "status-inactive"
                      }`}
                    >
                      {food.status}
                    </span>

                    <span className="admin-actions">

                      <button
                        className="edit-btn"
                        onClick={() => handleEditClick(food)}
                      >
                        ✏️
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(food.id)}
                      >
                        🗑️
                      </button>

                    </span>

                  </div>

                ))}

              </div>

            )}

          </div>

        )}


        {/* ORDERS */}
        {activeTab === "orders" && (

          <div className="admin-section">

            <h2>
              All Orders
            </h2>


            {ordersLoading ? (

              <p>
                Loading...
              </p>

            ) : orders.length === 0 ? (

              <p>
                No orders yet.
              </p>

            ) : (

              <div className="admin-table orders-admin-table">

                <div className="admin-table-header orders-admin-header">

                  <span>
                    Order ID
                  </span>

                  <span>
                    Customer
                  </span>

                  <span>
                    Total
                  </span>

                  <span>
                    Status
                  </span>

                </div>


                {orders.map((order) => (

                  <div
                    className="admin-table-row orders-admin-row"
                    key={order.id}
                  >

                    <span className="food-name">
                      #{order.id}
                    </span>

                    <span>
                      {order.customer_name}
                    </span>

                    <span>
                      ${Number(order.total || 0).toFixed(2)}
                    </span>

                    <span>

                      <select
                        className={`food-status ${getOrderStatusClass(
                          order.status
                        )}`}
                        value={order.status || "Pending"}
                        onChange={(e) =>
                          handleStatusChange(
                            order.id,
                            e.target.value
                          )
                        }
                      >

                        <option value="Pending">
                          Pending
                        </option>

                        <option value="Preparing">
                          Preparing
                        </option>

                        <option value="Ready">
                          Ready
                        </option>

                        <option value="Delivered">
                          Delivered
                        </option>

                        <option value="Cancelled">
                          Cancelled
                        </option>

                      </select>

                    </span>

                  </div>

                ))}

              </div>

            )}

          </div>

        )}


        {/* MESSAGES */}
        {activeTab === "messages" && (

          <div className="admin-section">

            <h2>
              Customer Messages
            </h2>


            {messagesLoading ? (

              <p>
                Loading messages...
              </p>

            ) : messages.length === 0 ? (

              <p>
                No messages yet.
              </p>

            ) : (

              <div className="admin-table">

                <div className="admin-table-header messages-header">

                  <span>
                    Name
                  </span>

                  <span>
                    Email
                  </span>

                  <span>
                    Message
                  </span>

                  <span>
                    Date
                  </span>

                </div>


                {messages.map((message) => (

                  <div
                    className="admin-table-row messages-row"
                    key={message.id}
                  >

                    <span className="food-name">
                      {message.name}
                    </span>

                    <span>
                      {message.email}
                    </span>

                    <span>
                      {message.message}
                    </span>

                    <span>
                      {message.created_at
                        ? new Date(
                            message.created_at
                          ).toLocaleDateString()
                        : "N/A"}
                    </span>

                  </div>

                ))}

              </div>

            )}

          </div>

        )}


        {/* CUSTOMERS */}
        {activeTab === "users" && (

          <div className="admin-section">

            <h2>
              Customers
            </h2>


            {usersLoading ? (

              <p>
                Loading customers...
              </p>

            ) : users.length === 0 ? (

              <p>
                No customers found.
              </p>

            ) : (

              <div className="admin-table">

                <div className="admin-table-header users-header">

                  <span>
                    Name
                  </span>

                  <span>
                    Email
                  </span>

                  <span>
                    Phone
                  </span>

                  <span>
                    Role
                  </span>

                  <span>
                    Joined
                  </span>

                </div>


                {users.map((user) => (

                  <div
                    className="admin-table-row users-row"
                    key={user.id}
                  >

                    <span className="food-name">
                      {user.name}
                    </span>

                    <span>
                      {user.email}
                    </span>

                    <span>
                      {user.phone || "Not provided"}
                    </span>

                    <span>
                      {user.role}
                    </span>

                    <span>
                      {user.created_at
                        ? new Date(
                            user.created_at
                          ).toLocaleDateString()
                        : "N/A"}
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

        <div
          className="modal-overlay"
          onClick={() => setShowForm(false)}
        >

          <div
            className="modal-box"
            onClick={(e) => e.stopPropagation()}
          >

            <h3>
              {editingId
                ? "Edit Food Item"
                : "Add New Food Item"}
            </h3>


            <form onSubmit={handleSubmit}>

              <div className="form-group">

                <label>
                  Food Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

              </div>


              <div className="form-group">

                <label>
                  Category
                </label>

                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                />

              </div>


              <div className="form-group">

                <label>
                  Price ($)
                </label>

                <input
                  type="number"
                  step="0.01"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  required
                />

              </div>


              <div className="form-group">

                <label>
                  Image Path
                </label>

                <input
                  type="text"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                />

              </div>


              <div className="form-group">

                <label>
                  Status
                </label>

                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >

                  <option value="Active">
                    Active
                  </option>

                  <option value="Inactive">
                    Inactive
                  </option>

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

                <button
                  type="submit"
                  className="save-btn"
                >
                  {editingId
                    ? "Update Item"
                    : "Add Item"}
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