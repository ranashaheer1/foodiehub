import React from "react";
import "./SpecialOffer.css";
import Button from "../Button/Button";

const SpecialOffer = () => {
  return (
    <section className="special-offer">
      <div className="offer-container">
        {/* LEFT CONTENT */}
        <div className="offer-left">
          <span className="offer-badge">🔥 Limited Time Offer</span>

          <h2 className="offer-title">
            Get <span className="highlight">30% OFF</span> <br />
            On Your First Order
          </h2>

          <p className="offer-text">
            Use code <strong>FOODIE30</strong> at checkout and enjoy a
            delicious discount on your favorite meals. Offer valid for a
            limited time only.
          </p>

          <div className="offer-timer">
            <div className="timer-box">
              <h3>02</h3>
              <p>Days</p>
            </div>
            <div className="timer-box">
              <h3>14</h3>
              <p>Hours</p>
            </div>
            <div className="timer-box">
              <h3>36</h3>
              <p>Mins</p>
            </div>
            <div className="timer-box">
              <h3>09</h3>
              <p>Secs</p>
            </div>
          </div>

          <Button text="Order Now" />
        </div>

        {/* RIGHT IMAGE */}
        <div className="offer-right">
          <div className="offer-glow"></div>
          <img
            src="/assets/offer-food.png"
            alt="Special Offer"
            className="offer-image"
          />
        </div>
      </div>
    </section>
  );
};

export default SpecialOffer;