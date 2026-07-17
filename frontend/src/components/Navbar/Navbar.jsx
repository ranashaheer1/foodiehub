import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./Navbar.css";
import Button from "../Button/Button";
import { useCart } from "../../context/CartContext";

const Navbar = () => {
const [scrolled, setScrolled] = useState(false);
const [menuOpen, setMenuOpen] = useState(false);
const [user, setUser] = useState(null);

const { cartCount } = useCart();
const navigate = useNavigate();
const location = useLocation();

useEffect(() => {
const loadUser = () => {
const customerToken = localStorage.getItem("customerToken");
const customerUser = localStorage.getItem("customerUser");


  const adminToken = localStorage.getItem("adminToken");
  const adminUser = localStorage.getItem("adminUser");

  if (customerToken && customerUser) {
    setUser(JSON.parse(customerUser));
  } else if (adminToken && adminUser) {
    setUser(JSON.parse(adminUser));
  } else {
    setUser(null);
  }
};

loadUser();

}, []);

useEffect(() => {
const handleScroll = () => {
setScrolled(window.scrollY > 20);
};


window.addEventListener("scroll", handleScroll);

return () => {
  window.removeEventListener("scroll", handleScroll);
};


}, []);

const isCustomer = user && user.role === "customer";
const isAdmin = user && user.role === "admin";

const handleSectionLink = (e, sectionId) => {
e.preventDefault();
setMenuOpen(false);


if (location.pathname === "/") {
  const element = document.getElementById(sectionId);

  if (element) {
    element.scrollIntoView({
      behavior: "smooth",
    });
  }
} else {
  navigate("/#" + sectionId);
}


};

return (
<nav className={"navbar " + (scrolled ? "navbar-scrolled" : "")}> <div className="navbar-container">


    <Link
      to="/"
      className="navbar-logo"
      onClick={() => setMenuOpen(false)}
    >
      🍔 Foodie<span>Hub</span>
    </Link>

    <ul
      className={
        "navbar-links " +
        (menuOpen ? "navbar-links-open" : "")
      }
    >
      <li>
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
        >
          Home
        </Link>
      </li>

      <li>
        <a
          href="#about"
          onClick={(e) =>
            handleSectionLink(e, "about")
          }
        >
          About
        </a>
      </li>

      <li>
        <a
          href="#menu"
          onClick={(e) =>
            handleSectionLink(e, "menu")
          }
        >
          Menu
        </a>
      </li>

      <li>
        <a
          href="#contact"
          onClick={(e) =>
            handleSectionLink(e, "contact")
          }
        >
          Contact
        </a>
      </li>

      {isCustomer && (
        <li>
          <Link
            to="/dashboard"
            onClick={() => setMenuOpen(false)}
          >
            📦 My Orders
          </Link>
        </li>
      )}

      {isAdmin && (
        <li>
          <Link
            to="/admin"
            onClick={() => setMenuOpen(false)}
          >
            ⚙️ Admin Panel
          </Link>
        </li>
      )}
    </ul>

    <div className="navbar-actions">

      {isCustomer && (
        <Link
          to="/cart"
          className="navbar-cart"
          onClick={() => setMenuOpen(false)}
        >
          🛒

          {cartCount > 0 && (
            <span className="cart-badge">
              {cartCount}
            </span>
          )}
        </Link>
      )}

      <a
        href="#menu"
        onClick={(e) =>
          handleSectionLink(e, "menu")
        }
      >
        <Button text="Order Now" />
      </a>

    </div>

    <button
      className={
        "navbar-toggle " +
        (menuOpen ? "navbar-toggle-open" : "")
      }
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
