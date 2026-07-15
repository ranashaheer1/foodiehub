import React, { useState } from "react";
import "./ContactSection.css";
import Button from "../Button/Button";

const API_URL = "http://localhost:5000/api/contact";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState({ loading: false, success: null, error: null });
  const [showLoginModal, setShowLoginModal] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    if (!token) {
      setShowLoginModal(true);
      return;
    }

    setStatus({ loading: true, success: null, error: null });

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Server error");
      }

      setStatus({ loading: false, success: true, error: null });
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      console.error("Contact form error:", err);
      setStatus({
        loading: false,
        success: false,
        error: err.message || "Message send nahi ho saka. Dobara try karein.",
      });
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-header">
        <span className="contact-badge">📞 Contact Us</span>
        <h2 className="contact-title">
          Get In <span className="highlight">Touch</span>
        </h2>
        <p className="contact-text">
          Have a question or feedback? We'd love to hear from you.
        </p>
      </div>

      <div className="contact-container">
        {/* LEFT INFO */}
        <div className="contact-info">
          <div className="info-item">
            <div className="info-icon">📍</div>
            <div>
              <h4>Our Location</h4>
              <p>123 Food Street, Karachi, Pakistan</p>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon">📱</div>
            <div>
              <h4>Phone Number</h4>
              <p>+92 300 1234567</p>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon">✉️</div>
            <div>
              <h4>Email Address</h4>
              <p>support@foodiehub.com</p>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon">🕒</div>
            <div>
              <h4>Working Hours</h4>
              <p>Mon - Sun: 9:00 AM - 11:00 PM</p>
            </div>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="contact-form-wrapper">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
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
              <label>Message</label>
              <textarea
                name="message"
                rows="5"
                placeholder="Write your message..."
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <Button
              text={status.loading ? "Sending..." : "Send Message"}
              type="submit"
              disabled={status.loading}
            />

            {status.success && (
              <p className="form-status form-success">
                ✅ Message delivered successfully!
              </p>
            )}
            {status.error && (
              <p className="form-status form-error">❌ {status.error}</p>
            )}
          </form>
        </div>
      </div>

      {/* LOGIN REQUIRED MODAL */}
      {showLoginModal && (
        <div className="login-modal-overlay" onClick={() => setShowLoginModal(false)}>
          <div className="login-modal" onClick={(e) => e.stopPropagation()}>
            <h3>Login Required</h3>
            <p>For sending message Login First!</p>
            <div className="login-modal-actions">
              <Button text="Login Karo" onClick={() => (window.location.href = "/login")} />
              <button className="login-modal-close" onClick={() => setShowLoginModal(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ContactSection;