import React from "react";
import "./WhyChooseUs.css";

const features = [
  {
    id: 1,
    icon: "🚀",
    title: "Fast Delivery",
    text: "Hot, fresh meals delivered to your door in under 30 minutes.",
  },
  {
    id: 2,
    icon: "🌿",
    title: "Fresh Ingredients",
    text: "We use only handpicked, quality ingredients in every dish.",
  },
  {
    id: 3,
    icon: "👨‍🍳",
    title: "Expert Chefs",
    text: "Our chefs bring years of experience to every recipe.",
  },
  {
    id: 4,
    icon: "🎧",
    title: "24/7 Support",
    text: "Our support team is always here to help, day or night.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="why-choose" id="why-choose">
      <div className="why-header">
        <span className="why-badge">✨ Why Choose Us</span>
        <h2 className="why-title">
          The <span className="highlight">FoodieHub</span> Difference
        </h2>
        <p className="why-text">
          We go beyond just delivering food — we deliver an experience you
          can trust.
        </p>
      </div>

      <div className="why-grid">
        {features.map((feature) => (
          <div key={feature.id} className="why-card">
            <div className="why-icon">{feature.icon}</div>
            <h3 className="why-card-title">{feature.title}</h3>
            <p className="why-card-text">{feature.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;