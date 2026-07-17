import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import Button from "../../components/Button/Button";
import API from "../../api/axios";

const Login = () => {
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
        const token = res.data.token;

        // Customer login data
        localStorage.setItem("customerToken", token);
        localStorage.setItem(
          "customerUser",
          JSON.stringify(user)
        );

        // Clear old conflicting keys
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        console.log(
          "CUSTOMER TOKEN SAVED:",
          localStorage.getItem("customerToken")
        );

        console.log(
          "CUSTOMER USER SAVED:",
          localStorage.getItem("customerUser")
        );

        navigate("/");
      }
    } catch (err) {
      const message =
        err.response?.data?.message ||
        "Something went wrong. Please try again.";

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-left">

        <div className="auth-overlay"></div>

        <div className="auth-brand">

          <h1>
            🍔 Foodie<span>Hub</span>
          </h1>

          <p>
            Welcome back! Log in to order your favorite
            meals and track your deliveries in real time.
          </p>

        </div>

      </div>

      <div className="auth-right">

        <div className="auth-form-box">

          <h2>
            Welcome Back
          </h2>

          <p className="auth-subtitle">
            Login to continue to your account
          </p>

          {error && (
            <div className="auth-error">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="form-group">

              <label>
                Email Address
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />

            </div>

            <div className="form-group">

              <label>
                Password
              </label>

              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />

            </div>

            <div className="auth-options">

              <label className="remember-me">

                <input
                  type="checkbox"
                />

                Remember me

              </label>

              <a
                href="#"
                className="forgot-link"
              >
                Forgot Password?
              </a>

            </div>

            <Button
              text={
                loading
                  ? "Logging in..."
                  : "Login"
              }
              type="submit"
            />

          </form>

          <p className="auth-switch">

            Don't have an account?

            <a href="/register">
              Register
            </a>

          </p>

        </div>

      </div>

    </div>
  );
};

export default Login;