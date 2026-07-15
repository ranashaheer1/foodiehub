import React from "react";
import "./AboutSection.css";

const AboutSection = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">
        {/* LEFT IMAGE */}
        <div className="about-left">
          <div className="about-glow"></div>
          <img
            src="/assets/about-restaurant.png"
            alt="Our Restaurant"
            className="about-image"
          />
          <div className="experience-badge">
            <h3>8+</h3>
            <p>Years of Experience</p>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="about-right">
          <span className="about-badge">🍽️ About Us</span>

          <h2 className="about-title">
            Cooking With Passion, <br />
            Serving With <span className="highlight">Love</span>
          </h2>

          <p className="about-text">
            Since day one, our mission has been simple — bring restaurant
            quality food straight to your doorstep. Every dish is prepared
            with fresh, handpicked ingredients by chefs who genuinely care
            about taste and quality.
          </p>

          <div className="about-points">
            <div className="point-item">
              <div className="point-icon">🌿</div>
              <div>
                <h4>Fresh Ingredients</h4>
                <p>Sourced daily from trusted local suppliers.</p>
              </div>
            </div>

            <div className="point-item">
              <div className="point-icon">👨‍🍳</div>
              <div>
                <h4>Expert Chefs</h4>
                <p>Years of experience crafting authentic flavors.</p>
              </div>
            </div>

            <div className="point-item">
              <div className="point-icon">⏱️</div>
              <div>
                <h4>Fast Delivery</h4>
                <p>Hot, fresh meals delivered in under 30 minutes.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;