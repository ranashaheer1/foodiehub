import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./Navbar.css";
import Button from "../Button/Button";
import { useCart } from "../../context/CartContext";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSectionLink = (e, sectionId) => {
    e.preventDefault();
    setMenuOpen(false);

    if (location.pathname === "/") {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  return (
    <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🍔 Foodie<span>Hub</span>
        </Link>

        <ul className={`navbar-links ${menuOpen ? "navbar-links-open" : ""}`}>
          <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
          <li><a href="#about" onClick={(e) => handleSectionLink(e, "about")}>About</a></li>
          <li><a href="#menu" onClick={(e) => handleSectionLink(e, "menu")}>Menu</a></li>
          <li><a href="#contact" onClick={(e) => handleSectionLink(e, "contact")}>Contact</a></li>
        </ul>

        <div className="navbar-actions">
          <Link to="/cart" className="navbar-cart" onClick={() => setMenuOpen(false)}>
            🛒
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>

          <a href="#menu" onClick={(e) => handleSectionLink(e, "menu")}>
            <Button text="Order Now" />
          </a>
        </div>

        <button
          className={`navbar-toggle ${menuOpen ? "navbar-toggle-open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;