import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleLink = (e, sectionId) => {
    e.preventDefault();
    if (location.pathname === "/") {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    console.log("Newsletter signup:", email);
    setSubscribed(true);
    setEmail("");

    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* BRAND */}
        <div className="footer-col footer-brand">
          <h2 className="footer-logo">
            🍔 Foodie<span>Hub</span>
          </h2>
          <p>
            Delicious food, delivered fast. Fresh ingredients, expert chefs,
            and unforgettable taste — right at your door.
          </p>
          <div className="footer-socials">
            <a href="#">📘</a>
            <a href="#">📷</a>
            <a href="#">🐦</a>
            <a href="#">▶️</a>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><a href="#about" onClick={(e) => handleLink(e, "about")}>About Us</a></li>
            <li><a href="#menu" onClick={(e) => handleLink(e, "menu")}>Menu</a></li>
            <li><a href="#contact" onClick={(e) => handleLink(e, "contact")}>Contact</a></li>
          </ul>
        </div>

        {/* SUPPORT */}
        <div className="footer-col">
          <h3>Support</h3>
          <ul>
            <li><a href="#">FAQs</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms & Conditions</a></li>
            <li><a href="#">Refund Policy</a></li>
          </ul>
        </div>

        {/* NEWSLETTER */}
        <div className="footer-col footer-newsletter">
          <h3>Stay Updated</h3>
          <p>Subscribe to get special offers and updates.</p>

          {subscribed ? (
            <p className="newsletter-success">✅ Thanks for subscribing!</p>
          ) : (
            <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit">➤</button>
            </form>
          )}
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} FoodieHub. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;