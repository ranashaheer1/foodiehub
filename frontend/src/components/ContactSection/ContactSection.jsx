import React, { useState } from "react";
import "./ContactSection.css";
import Button from "../Button/Button";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    setFormData({ name: "", email: "", message: "" });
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

            <Button text="Send Message" type="submit" />
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;