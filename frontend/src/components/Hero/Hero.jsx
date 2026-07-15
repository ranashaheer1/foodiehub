import React from "react";
import "./Hero.css";
import Button from "../Button/Button";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        {/* LEFT CONTENT */}
        <div className="hero-left">
          <span className="hero-badge">🔥 #1 Food Delivery App</span>

          <h1 className="hero-title">
            Delicious Food <br />
            Delivered <span className="highlight">Fast</span> To Your Door
          </h1>

          <p className="hero-text">
            Order your favorite meals from the best restaurants in town.
            Fresh ingredients, fast delivery, and unforgettable taste — all
            in one place.
          </p>

          <div className="hero-buttons">
            <a href="#menu">
              <Button text="Order Now" />
            </a>
            <a href="#menu">
              <Button text="View Menu" variant="outline" />
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat-box">
              <h3>10K+</h3>
              <p>Happy Customers</p>
            </div>
            <div className="stat-box">
              <h3>500+</h3>
              <p>Menu Items</p>
            </div>
            <div className="stat-box">
              <h3>4.9★</h3>
              <p>Average Rating</p>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="hero-right">
          <div className="hero-glow"></div>

          <img
            src="/assets/hero-food.png"
            alt="Delicious Food"
            className="hero-image"
          />

          <div className="floating-badge badge-rating">
            <span>⭐ 4.9</span>
            <p>2,500+ Reviews</p>
          </div>

          <div className="floating-badge badge-delivery">
            <span>🚚 Free Delivery</span>
            <p>On orders over $30</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;