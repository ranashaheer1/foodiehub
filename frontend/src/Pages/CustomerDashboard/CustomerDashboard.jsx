import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./CustomerDashboard.css";

const CustomerDashboard = () => {
  const [activeTab, setActiveTab] = useState("orders");
  const [user, setUser] = useState(null);
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  const [editingField, setEditingField] = useState(null);
  const [profileData, setProfileData] = useState({ name: "", email: "", phone: "" });

  const [orderHistory, setOrderHistory] = useState([]);

  const [addresses, setAddresses] = useState([]);
  const [newAddress, setNewAddress] = useState({ label: "", details: "" });
  const [showAddressForm, setShowAddressForm] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      setProfileData({
        name: parsedUser.name || "",
        email: parsedUser.email || "",
        phone: parsedUser.phone || "",
      });
    }

    const storedAddresses = localStorage.getItem("addresses");
    if (storedAddresses) {
      setAddresses(JSON.parse(storedAddresses));
    } else {
      const defaultAddresses = [{ id: 1, label: "🏠 Home", details: "123 Food Street, Karachi, Pakistan" }];
      setAddresses(defaultAddresses);
      localStorage.setItem("addresses", JSON.stringify(defaultAddresses));
    }
  }, []);

  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const res = await fetch("http://localhost:5000/api/orders/my-orders", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();

        if (data.success) {
          setOrderHistory(data.orders);
        } else {
          console.error("Failed to fetch orders:", data.message);
        }
      } catch (err) {
        console.error("Error fetching orders:", err);
      }
    };

    fetchOrders();

    const intervalId = setInterval(fetchOrders, 8000);

    return () => clearInterval(intervalId);
  }, []);

  const getStatusClass = (status) => {
    if (status === "Delivered") return "status-delivered";
    if (status === "Cancelled") return "status-cancelled";
    return "status-pending";
  };

  const handleFieldChange = (field, value) => {
    setProfileData({ ...profileData, [field]: value });
  };

  const handleSaveField = (field) => {
    const updatedUser = { ...user, [field]: profileData[field] };
    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setEditingField(null);
  };

  const handleImageClick = () => {
    fileInputRef.current.click();
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);

    const token = localStorage.getItem("token");
    const formData = new FormData();
    formData.append("profileImage", file);

    try {
      const res = await fetch("http://localhost:5000/api/auth/upload-profile-picture", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        const updatedUser = { ...user, profile_image: data.profileImage };
        setUser(updatedUser);
        localStorage.setItem("user", JSON.stringify(updatedUser));
      } else {
        alert(data.message || "Failed to upload image");
      }
    } catch (err) {
      console.error("Upload error:", err);
      alert("Failed to upload image");
    } finally {
      setUploading(false);
    }
  };

  const handleAddAddress = (e) => {
    e.preventDefault();
    if (!newAddress.label || !newAddress.details) return;

    const updated = [...addresses, { id: Date.now(), label: newAddress.label, details: newAddress.details }];
    setAddresses(updated);
    localStorage.setItem("addresses", JSON.stringify(updated));
    setNewAddress({ label: "", details: "" });
    setShowAddressForm(false);
  };

  const handleRemoveAddress = (id) => {
    const updated = addresses.filter((a) => a.id !== id);
    setAddresses(updated);
    localStorage.setItem("addresses", JSON.stringify(updated));
  };

  const totalSpent = orderHistory.reduce((sum, o) => sum + Number(o.total), 0);

  if (!user) {
    return (
      <div className="dashboard-page">
        <p>Please login to view your dashboard.</p>
      </div>
    );
  }

  const profileImageUrl = user.profile_image
    ? `http://localhost:5000${user.profile_image}`
    : "/assets/user-avatar.jpg";

  return (
    <div className="dashboard-page">
      {/* SIDEBAR */}
      <aside className="dashboard-sidebar">
        <div className="dashboard-profile-card">
          <div className="dashboard-avatar-wrapper">
            <img src={profileImageUrl} alt="Profile" className="dashboard-avatar" />
            <button className="avatar-edit-btn" onClick={handleImageClick} disabled={uploading}>
              {uploading ? "⏳" : "📷"}
            </button>
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleImageChange}
              style={{ display: "none" }}
            />
          </div>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
        </div>

        <nav className="dashboard-nav">
          <button className={activeTab === "orders" ? "active" : ""} onClick={() => setActiveTab("orders")}>
            📦 My Orders
          </button>
          <button className={activeTab === "profile" ? "active" : ""} onClick={() => setActiveTab("profile")}>
            👤 Profile Details
          </button>
          <button className={activeTab === "addresses" ? "active" : ""} onClick={() => setActiveTab("addresses")}>
            📍 Saved Addresses
          </button>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="dashboard-content">
        <div className="dashboard-stats">
          <div className="dashboard-stat-box">
            <h3>{orderHistory.length}</h3>
            <p>Total Orders</p>
          </div>
          <div className="dashboard-stat-box">
            <h3>${totalSpent.toFixed(2)}</h3>
            <p>Total Spent</p>
          </div>
          <div className="dashboard-stat-box">
            <h3>$0.00</h3>
            <p>Wallet Balance</p>
          </div>
        </div>

        {activeTab === "orders" && (
          <div className="dashboard-section">
            <h2>Order History</h2>

            {orderHistory.length === 0 ? (
              <div className="empty-orders">
                <span>📦</span>
                <p>You haven't placed any orders yet.</p>
              </div>
            ) : (
              <div className="orders-table">
                <div className="orders-table-header">
                  <span>Order ID</span>
                  <span>Date</span>
                  <span>Items</span>
                  <span>Total</span>
                  <span>Status</span>
                </div>

                {orderHistory.map((order) => (
                  <div className="orders-table-row" key={order.id}>
                    <span className="order-id">#{order.id}</span>
                    <span>{new Date(order.created_at).toLocaleDateString()}</span>
                    <span className="order-items">
                      {order.items && order.items.length > 0
                        ? order.items.map((item) => `${item.food_name} x${item.quantity}`).join(", ")
                        : "—"}
                    </span>
                    <span>${Number(order.total).toFixed(2)}</span>
                    <span className={`order-status ${getStatusClass(order.status)}`}>
                      {order.status || "Pending"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "profile" && (
          <div className="dashboard-section">
            <h2>Profile Details</h2>
            <div className="profile-details-card">
              <div className="detail-row">
                <label>Full Name</label>
                {editingField === "name" ? (
                  <div className="detail-edit-row">
                    <input type="text" value={profileData.name} onChange={(e) => handleFieldChange("name", e.target.value)} />
                    <button onClick={() => handleSaveField("name")}>Save</button>
                  </div>
                ) : (
                  <div className="detail-view-row">
                    <p>{user.name}</p>
                    <button className="edit-icon-btn" onClick={() => setEditingField("name")}>✏️</button>
                  </div>
                )}
              </div>

              <div className="detail-row">
                <label>Email Address</label>
                {editingField === "email" ? (
                  <div className="detail-edit-row">
                    <input type="email" value={profileData.email} onChange={(e) => handleFieldChange("email", e.target.value)} />
                    <button onClick={() => handleSaveField("email")}>Save</button>
                  </div>
                ) : (
                  <div className="detail-view-row">
                    <p>{user.email}</p>
                    <button className="edit-icon-btn" onClick={() => setEditingField("email")}>✏️</button>
                  </div>
                )}
              </div>

              <div className="detail-row">
                <label>Phone Number</label>
                {editingField === "phone" ? (
                  <div className="detail-edit-row">
                    <input type="text" value={profileData.phone} onChange={(e) => handleFieldChange("phone", e.target.value)} />
                    <button onClick={() => handleSaveField("phone")}>Save</button>
                  </div>
                ) : (
                  <div className="detail-view-row">
                    <p>{user.phone || "Not added"}</p>
                    <button className="edit-icon-btn" onClick={() => setEditingField("phone")}>✏️</button>
                  </div>
                )}
              </div>

              <div className="detail-row">
                <label>Member Since</label>
                <p>January 2025</p>
              </div>

              <Link to="/change-password" className="change-password-link-btn">
                🔒 Change Password
              </Link>
            </div>
          </div>
        )}

        {activeTab === "addresses" && (
          <div className="dashboard-section">
            <div className="admin-section-header">
              <h2>Saved Addresses</h2>
              <button className="add-food-btn" onClick={() => setShowAddressForm(!showAddressForm)}>
                + Add Address
              </button>
            </div>

            {showAddressForm && (
              <form className="add-address-form" onSubmit={handleAddAddress}>
                <input
                  type="text"
                  placeholder="Label (e.g. Home, Office)"
                  value={newAddress.label}
                  onChange={(e) => setNewAddress({ ...newAddress, label: e.target.value })}
                  required
                />
                <input
                  type="text"
                  placeholder="Full address"
                  value={newAddress.details}
                  onChange={(e) => setNewAddress({ ...newAddress, details: e.target.value })}
                  required
                />
                <button type="submit" className="save-btn">Save Address</button>
              </form>
            )}

            {addresses.length === 0 ? (
              <p className="no-address-text">No saved addresses yet.</p>
            ) : (
              addresses.map((addr) => (
                <div className="address-card" key={addr.id}>
                  <div>
                    <h4>{addr.label}</h4>
                    <p>{addr.details}</p>
                  </div>
                  <button className="remove-address-btn" onClick={() => handleRemoveAddress(addr.id)}>
                    🗑️
                  </button>
                </div>
              ))
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default CustomerDashboard;