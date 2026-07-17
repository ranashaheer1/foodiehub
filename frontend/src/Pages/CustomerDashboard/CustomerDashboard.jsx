import React, {
  useState,
  useEffect,
  useRef,
} from "react";

import { Link } from "react-router-dom";

import "./CustomerDashboard.css";

import API from "../../api/axios";

const API_URL = "http://localhost:5000";

const CustomerDashboard = () => {

  const [activeTab, setActiveTab] =
    useState("orders");

  const [user, setUser] =
    useState(null);

  const fileInputRef =
    useRef(null);

  const [uploading, setUploading] =
    useState(false);

  const [editingField, setEditingField] =
    useState(null);

  const [profileData, setProfileData] =
    useState({
      name: "",
      email: "",
      phone: "",
    });

  const [orderHistory, setOrderHistory] =
    useState([]);

  const [addresses, setAddresses] =
    useState([]);

  const [newAddress, setNewAddress] =
    useState({
      label: "",
      details: "",
    });

  const [showAddressForm, setShowAddressForm] =
    useState(false);

  // ==========================================
  // LOAD CUSTOMER
  // ==========================================

  useEffect(() => {

    const storedUser =
      localStorage.getItem("customerUser");

    const token =
      localStorage.getItem("customerToken");

    console.log(
      "DASHBOARD CUSTOMER TOKEN:",
      token
    );

    console.log(
      "DASHBOARD CUSTOMER USER:",
      storedUser
    );

    if (!storedUser || !token) {
      return;
    }

    try {

      const parsedUser =
        JSON.parse(storedUser);

      setUser(parsedUser);

      setProfileData({
        name: parsedUser.name || "",
        email: parsedUser.email || "",
        phone: parsedUser.phone || "",
      });

    } catch (error) {

      console.error(
        "Failed to load customer:",
        error
      );

    }

  }, []);

  // ==========================================
  // FETCH ADDRESSES
  // ==========================================

  useEffect(() => {

    const fetchAddresses = async () => {

      const token =
        localStorage.getItem("customerToken");

      if (!token) return;

      try {

        const res =
          await API.get("/auth/addresses");

        if (res.data.success) {

          setAddresses(
            res.data.addresses || []
          );

        }

      } catch (error) {

        console.error(
          "Failed to fetch addresses:",
          error
        );

      }

    };

    fetchAddresses();

  }, []);

  // ==========================================
  // FETCH ORDERS
  // ==========================================

  useEffect(() => {

    const fetchOrders = async () => {

      const token =
        localStorage.getItem("customerToken");

      if (!token) return;

      try {

        const res =
          await API.get("/orders/my-orders");

        if (res.data.success) {

          setOrderHistory(
            res.data.orders || []
          );

        }

      } catch (error) {

        console.error(
          "Failed to fetch orders:",
          error
        );

      }

    };

    fetchOrders();

    const intervalId =
      setInterval(
        fetchOrders,
        8000
      );

    return () =>
      clearInterval(intervalId);

  }, []);

  // ==========================================
  // STATUS CLASS
  // ==========================================

  const getStatusClass = (status) => {

    if (status === "Delivered") {
      return "status-delivered";
    }

    if (status === "Cancelled") {
      return "status-cancelled";
    }

    if (
      status === "Preparing" ||
      status === "Ready"
    ) {
      return "status-preparing";
    }

    return "status-pending";

  };

  // ==========================================
  // PROFILE CHANGE
  // ==========================================

  const handleFieldChange = (
    field,
    value
  ) => {

    setProfileData({
      ...profileData,
      [field]: value,
    });

  };

  // ==========================================
  // SAVE PROFILE
  // ==========================================

  const handleSaveField = async (
    field
  ) => {

    if (!user) return;

    try {

      const res =
        await API.put(
          "/auth/profile",
          {
            name:
              field === "name"
                ? profileData.name
                : user.name,

            email:
              field === "email"
                ? profileData.email
                : user.email,

            phone:
              field === "phone"
                ? profileData.phone
                : user.phone,
          }
        );

      if (!res.data.success) {

        alert(res.data.message);

        return;

      }

      const updatedUser = {
        ...user,
        [field]: profileData[field],
      };

      setUser(updatedUser);

      localStorage.setItem(
        "customerUser",
        JSON.stringify(updatedUser)
      );

      setEditingField(null);

      alert(
        "Profile updated successfully!"
      );

    } catch (error) {

      console.error(
        "Profile update error:",
        error
      );

      alert(
        error.response?.data?.message ||
        "Failed to update profile"
      );

    }

  };

  // ==========================================
  // PROFILE IMAGE
  // ==========================================

  const handleImageClick = () => {

    fileInputRef.current.click();

  };

  const handleImageChange = async (
    e
  ) => {

    const file =
      e.target.files[0];

    if (!file) return;

    setUploading(true);

    const formData =
      new FormData();

    formData.append(
      "profileImage",
      file
    );

    try {

      const res =
        await API.post(
          "/auth/upload-profile-picture",
          formData
        );

      if (res.data.success) {

        const updatedUser = {
          ...user,
          profile_image:
            res.data.profileImage,
        };

        setUser(updatedUser);

        localStorage.setItem(
          "customerUser",
          JSON.stringify(updatedUser)
        );

      } else {

        alert(
          res.data.message ||
          "Failed to upload image"
        );

      }

    } catch (error) {

      console.error(
        "Upload error:",
        error
      );

      alert(
        error.response?.data?.message ||
        "Failed to upload image"
      );

    } finally {

      setUploading(false);

    }

  };

  // ==========================================
  // ADD ADDRESS
  // ==========================================

  const handleAddAddress = async (
    e
  ) => {

    e.preventDefault();

    if (
      !newAddress.label ||
      !newAddress.details
    ) {
      return;
    }

    try {

      const res =
        await API.post(
          "/auth/addresses",
          newAddress
        );

      if (res.data.success) {

        setAddresses([
          res.data.address,
          ...addresses,
        ]);

        setNewAddress({
          label: "",
          details: "",
        });

        setShowAddressForm(false);

      } else {

        alert(res.data.message);

      }

    } catch (error) {

      console.error(error);

      alert(
        error.response?.data?.message ||
        "Failed to add address"
      );

    }

  };

  // ==========================================
  // REMOVE ADDRESS
  // ==========================================

  const handleRemoveAddress = async (
    id
  ) => {

    try {

      const res =
        await API.delete(
          `/auth/addresses/${id}`
        );

      if (res.data.success) {

        setAddresses(
          addresses.filter(
            (address) =>
              address.id !== id
          )
        );

      }

    } catch (error) {

      console.error(error);

      alert(
        error.response?.data?.message ||
        "Failed to delete address"
      );

    }

  };

  // ==========================================
  // TOTAL SPENT
  // ==========================================

  const totalSpent =
    orderHistory.reduce(
      (sum, order) =>
        sum +
        Number(order.total || 0),
      0
    );

  // ==========================================
  // LOGIN CHECK
  // ==========================================

  if (!user) {

    return (

      <div className="dashboard-page">

        <p>
          Please login to view your dashboard.
        </p>

      </div>

    );

  }

  // ==========================================
  // PROFILE IMAGE
  // ==========================================

  const profileImageUrl =
    user.profile_image
      ? `${API_URL}${user.profile_image}`
      : "/assets/user-avatar.jpg";

  return (

    <div className="dashboard-page">

      {/* SIDEBAR */}

      <aside className="dashboard-sidebar">

        <div className="dashboard-profile-card">

          <div className="dashboard-avatar-wrapper">

            <img
              src={profileImageUrl}
              alt="Profile"
              className="dashboard-avatar"
            />

            <button
              className="avatar-edit-btn"
              onClick={handleImageClick}
              disabled={uploading}
            >
              {uploading
                ? "⏳"
                : "📷"}
            </button>

            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleImageChange}
              style={{
                display: "none",
              }}
            />

          </div>

          <h3>
            {user.name}
          </h3>

          <p>
            {user.email}
          </p>

        </div>

        <nav className="dashboard-nav">

          <button
            className={
              activeTab === "orders"
                ? "active"
                : ""
            }
            onClick={() =>
              setActiveTab("orders")
            }
          >
            📦 My Orders
          </button>

          <button
            className={
              activeTab === "profile"
                ? "active"
                : ""
            }
            onClick={() =>
              setActiveTab("profile")
            }
          >
            👤 Profile Details
          </button>

          <button
            className={
              activeTab === "addresses"
                ? "active"
                : ""
            }
            onClick={() =>
              setActiveTab("addresses")
            }
          >
            📍 Saved Addresses
          </button>

        </nav>

      </aside>

      {/* MAIN */}

      <main className="dashboard-content">

        {/* STATS */}

        <div className="dashboard-stats">

          <div className="dashboard-stat-box">

            <h3>
              {orderHistory.length}
            </h3>

            <p>
              Total Orders
            </p>

          </div>

          <div className="dashboard-stat-box">

            <h3>
              ${totalSpent.toFixed(2)}
            </h3>

            <p>
              Total Spent
            </p>

          </div>

          <div className="dashboard-stat-box">

            <h3>
              $0.00
            </h3>

            <p>
              Wallet Balance
            </p>

          </div>

        </div>

        {/* ORDERS */}

        {activeTab === "orders" && (

          <div className="dashboard-section">

            <h2>
              Order History
            </h2>

            {orderHistory.length === 0 ? (

              <div className="empty-orders">

                <span>
                  📦
                </span>

                <p>
                  You haven't placed any orders yet.
                </p>

              </div>

            ) : (

              <div className="orders-table">

                <div className="orders-table-header">

                  <span>
                    Order ID
                  </span>

                  <span>
                    Date
                  </span>

                  <span>
                    Items
                  </span>

                  <span>
                    Total
                  </span>

                  <span>
                    Status
                  </span>

                </div>

                {orderHistory.map(
                  (order) => (

                    <div
                      className="orders-table-row"
                      key={order.id}
                    >

                      <span className="order-id">
                        #{order.id}
                      </span>

                      <span>
                        {order.created_at
                          ? new Date(
                              order.created_at
                            ).toLocaleDateString()
                          : "N/A"}
                      </span>

                      <span className="order-items">

                        {order.items &&
                        order.items.length > 0
                          ? order.items
                              .map(
                                (item) =>
                                  `${item.food_name} x${item.quantity}`
                              )
                              .join(", ")
                          : "—"}

                      </span>

                      <span>
                        $
                        {Number(
                          order.total || 0
                        ).toFixed(2)}
                      </span>

                      <span
                        className={`order-status ${getStatusClass(
                          order.status
                        )}`}
                      >
                        {order.status ||
                          "Pending"}
                      </span>

                    </div>

                  )
                )}

              </div>

            )}

          </div>

        )}

        {/* PROFILE */}

        {activeTab === "profile" && (

          <div className="dashboard-section">

            <h2>
              Profile Details
            </h2>

            <div className="profile-details-card">

              <div className="detail-row">

                <label>
                  Full Name
                </label>

                {editingField === "name" ? (

                  <div className="detail-edit-row">

                    <input
                      type="text"
                      value={profileData.name}
                      onChange={(e) =>
                        handleFieldChange(
                          "name",
                          e.target.value
                        )
                      }
                    />

                    <button
                      onClick={() =>
                        handleSaveField("name")
                      }
                    >
                      Save
                    </button>

                  </div>

                ) : (

                  <div className="detail-view-row">

                    <p>
                      {user.name}
                    </p>

                    <button
                      className="edit-icon-btn"
                      onClick={() => {

                        setProfileData({
                          ...profileData,
                          name:
                            user.name || "",
                        });

                        setEditingField("name");

                      }}
                    >
                      ✏️
                    </button>

                  </div>

                )}

              </div>

              <div className="detail-row">

                <label>
                  Email Address
                </label>

                {editingField === "email" ? (

                  <div className="detail-edit-row">

                    <input
                      type="email"
                      value={profileData.email}
                      onChange={(e) =>
                        handleFieldChange(
                          "email",
                          e.target.value
                        )
                      }
                    />

                    <button
                      onClick={() =>
                        handleSaveField("email")
                      }
                    >
                      Save
                    </button>

                  </div>

                ) : (

                  <div className="detail-view-row">

                    <p>
                      {user.email}
                    </p>

                    <button
                      className="edit-icon-btn"
                      onClick={() => {

                        setProfileData({
                          ...profileData,
                          email:
                            user.email || "",
                        });

                        setEditingField("email");

                      }}
                    >
                      ✏️
                    </button>

                  </div>

                )}

              </div>

              <div className="detail-row">

                <label>
                  Phone Number
                </label>

                {editingField === "phone" ? (

                  <div className="detail-edit-row">

                    <input
                      type="text"
                      value={profileData.phone}
                      onChange={(e) =>
                        handleFieldChange(
                          "phone",
                          e.target.value
                        )
                      }
                    />

                    <button
                      onClick={() =>
                        handleSaveField("phone")
                      }
                    >
                      Save
                    </button>

                  </div>

                ) : (

                  <div className="detail-view-row">

                    <p>
                      {user.phone ||
                        "Not added"}
                    </p>

                    <button
                      className="edit-icon-btn"
                      onClick={() => {

                        setProfileData({
                          ...profileData,
                          phone:
                            user.phone || "",
                        });

                        setEditingField("phone");

                      }}
                    >
                      ✏️
                    </button>

                  </div>

                )}

              </div>

              <div className="detail-row">

                <label>
                  Member Since
                </label>

                <p>
                  {user.created_at
                    ? new Date(
                        user.created_at
                      ).toLocaleDateString()
                    : "N/A"}
                </p>

              </div>

              <Link
                to="/change-password"
                className="change-password-link-btn"
              >
                🔒 Change Password
              </Link>

            </div>

          </div>

        )}

        {/* ADDRESSES */}

        {activeTab === "addresses" && (

          <div className="dashboard-section">

            <div className="admin-section-header">

              <h2>
                Saved Addresses
              </h2>

              <button
                className="add-food-btn"
                onClick={() =>
                  setShowAddressForm(
                    !showAddressForm
                  )
                }
              >
                + Add Address
              </button>

            </div>

            {showAddressForm && (

              <form
                className="add-address-form"
                onSubmit={handleAddAddress}
              >

                <input
                  type="text"
                  placeholder="Label (e.g. Home, Office)"
                  value={newAddress.label}
                  onChange={(e) =>
                    setNewAddress({
                      ...newAddress,
                      label: e.target.value,
                    })
                  }
                  required
                />

                <input
                  type="text"
                  placeholder="Full address"
                  value={newAddress.details}
                  onChange={(e) =>
                    setNewAddress({
                      ...newAddress,
                      details: e.target.value,
                    })
                  }
                  required
                />

                <button
                  type="submit"
                  className="save-btn"
                >
                  Save Address
                </button>

              </form>

            )}

            {addresses.length === 0 ? (

              <p className="no-address-text">
                No saved addresses yet.
              </p>

            ) : (

              addresses.map(
                (address) => (

                  <div
                    className="address-card"
                    key={address.id}
                  >

                    <div>

                      <h4>
                        {address.label}
                      </h4>

                      <p>
                        {address.details}
                      </p>

                    </div>

                    <button
                      className="remove-address-btn"
                      onClick={() =>
                        handleRemoveAddress(
                          address.id
                        )
                      }
                    >
                      🗑️
                    </button>

                  </div>

                )
              )

            )}

          </div>

        )}

      </main>

    </div>

  );

};

export default CustomerDashboard;