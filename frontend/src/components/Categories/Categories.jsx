import React from "react";
import "./Categories.css";

const categories = [
  { id: 1, name: "Pizza", icon: "🍕" },
  { id: 2, name: "Burger", icon: "🍔" },
  { id: 3, name: "Biryani", icon: "🍛" },
  { id: 4, name: "Chinese", icon: "🥡" },
  { id: 5, name: "Desserts", icon: "🍰" },
  { id: 6, name: "Drinks", icon: "🥤" },
];

const Categories = () => {
  return (
    <section className="categories" id="categories">
      <div className="categories-header">
        <span className="categories-badge">🍴 Categories</span>
        <h2 className="categories-title">
          Explore Our <span className="highlight">Menu Categories</span>
        </h2>
        <p className="categories-text">
          Choose from a wide variety of delicious categories, crafted to
          satisfy every craving.
        </p>
      </div>

      <div className="categories-grid">
        {categories.map((cat, index) => (
          <div
            className="category-card"
            key={cat.id}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="category-icon">{cat.icon}</div>
            <h3>{cat.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;