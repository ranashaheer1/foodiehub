import React, { useState, useEffect } from "react";
import "./PopularMenu.css";
import Button from "../Button/Button";
import { useCart } from "../../context/CartContext";
import API from "../../api/axios";

const PopularMenu = () => {
  const { addToCart } = useCart();
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const res = await API.get("/foods");
        if (res.data.success) {
          setMenuItems(res.data.foods);
        }
      } catch (err) {
        console.error("Failed to load menu:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchFoods();
  }, []);

  return (
    <section className="popular-menu" id="menu">
      <div className="menu-header">
        <span className="menu-badge">🍽️ Popular Menu</span>
        <h2 className="menu-title">
          Our Most <span className="highlight">Loved Dishes</span>
        </h2>
        <p className="menu-text">
          Handpicked favorites our customers order again and again.
        </p>
      </div>

      {loading ? (
        <p className="menu-loading">Loading menu...</p>
      ) : menuItems.length === 0 ? (
        <p className="menu-loading">No menu items available right now.</p>
      ) : (
        <div className="menu-grid">
          {menuItems.map((item, index) => (
            <div
              className="menu-card"
              key={item.id}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="menu-card-image">
                <img src={item.image} alt={item.name} />
                <span className="menu-card-rating">⭐ {item.rating}</span>
              </div>

              <div className="menu-card-body">
                <span className="menu-card-category">{item.category}</span>
                <h3>{item.name}</h3>

                <div className="menu-card-footer">
                  <p className="menu-card-price">${Number(item.price).toFixed(2)}</p>
                  <div onClick={() => addToCart(item)}>
                    <Button text="Add to Cart" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default PopularMenu;