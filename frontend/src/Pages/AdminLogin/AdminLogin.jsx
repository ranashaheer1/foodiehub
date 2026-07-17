import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminLogin.css";
import API from "../../api/axios";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const res = await API.post("/auth/login", {
        email: formData.email,
        password: formData.password,
      });

      if (res.data.success) {
        const user = res.data.user;

        console.log("LOGIN USER:", user);

        // Check admin role
        if (user.role !== "admin") {
          setError(
            "Access denied. Only admin can access this panel."
          );

          setLoading(false);
          return;
        }

        // Save admin data separately
        localStorage.setItem(
          "adminToken",
          res.data.token
        );

        localStorage.setItem(
          "adminUser",
          JSON.stringify(user)
        );

        // Go to admin dashboard
        navigate("/admin");
      }
    } catch (err) {
      const message =
        err.response?.data?.message ||
        "Invalid email or password. Please try again.";

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">

      <div className="admin-login-card">

        <div className="admin-login-logo">
          🍔 Foodie<span>Hub</span>
        </div>

        <p className="admin-login-label">
          ADMIN PANEL
        </p>

        <h1>
          Welcome Back
        </h1>

        <p className="admin-login-subtitle">
          Login to manage your restaurant
        </p>

        {error && (
          <div className="admin-login-error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          <div className="admin-form-group">

            <label>
              Email Address
            </label>

            <input
              type="email"
              name="email"
              placeholder="admin@foodiehub.com"
              value={formData.email}
              onChange={handleChange}
              required
            />

          </div>

          <div className="admin-form-group">

            <label>
              Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="Enter admin password"
              value={formData.password}
              onChange={handleChange}
              required
            />

          </div>

          <button
            type="submit"
            className="admin-login-btn"
            disabled={loading}
          >
            {loading
              ? "Logging in..."
              : "Login to Admin Panel"}
          </button>

        </form>

        <button
          className="back-to-website"
          onClick={() => navigate("/")}
        >
          ← Back to Website
        </button>

      </div>

    </div>
  );
};

export default AdminLogin;