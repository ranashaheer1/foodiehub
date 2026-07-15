import React, { useState, useEffect } from "react";
import "./FloatingProfile.css";

const FloatingProfile = () => {
  const [user, setUser] = useState(null);
  const [panelOpen, setPanelOpen] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setPanelOpen(false);
    window.location.href = "/";
  };

  // LOGGED OUT — simple Login button only
  if (!user) {
    return (
      <div className="floating-profile">
        <a href="/login" className="floating-login-btn">
          Login
        </a>
      </div>
    );
  }

  const profileImageUrl = user.profile_image
    ? `http://localhost:5000${user.profile_image}`
    : "/assets/user-avatar.jpg";

  // LOGGED IN — profile icon + panel
  return (
    <div className="floating-profile">
      {panelOpen && (
        <div className="profile-panel">
          <div className="profile-panel-header">
            <img
              src={profileImageUrl}
              alt="Profile"
              className="panel-avatar"
            />
            <div>
              <h4>{user.name}</h4>
              <p>{user.email}</p>
            </div>
          </div>

          <div className="profile-stats">
            <div className="stat-box">
              <h3>0</h3>
              <p>Orders</p>
            </div>
            <div className="stat-box">
              <h3>$0.00</h3>
              <p>Balance</p>
            </div>
          </div>

          <div className="profile-settings">
            <h5>Account</h5>
            <a href="/dashboard" className="change-password-link">
              📊 My Dashboard
            </a>
            <a href="/change-password" className="change-password-link">
              🔒 Change Password
            </a>
          </div>

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      )}

      <button
        className="floating-icon-btn"
        onClick={() => setPanelOpen(!panelOpen)}
      >
        <img
          src={profileImageUrl}
          alt="Profile"
          className="floating-avatar"
        />
      </button>
    </div>
  );
};

export default FloatingProfile;