import React, { useState, useEffect } from "react";
import "./SpecialOffer.css";
import Button from "../Button/Button";

const SpecialOffer = () => {
  // Set the offer end date/time (adjust as needed)
  const getTargetDate = () => {
    const target = new Date();
    target.setDate(target.getDate() + 2);
    target.setHours(target.getHours() + 14);
    target.setMinutes(target.getMinutes() + 36);
    target.setSeconds(target.getSeconds() + 9);
    return target;
  };

  const [targetDate] = useState(getTargetDate);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = targetDate.getTime() - new Date().getTime();

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const formatNumber = (num) => String(num).padStart(2, "0");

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
              <h3>{formatNumber(timeLeft.days)}</h3>
              <p>Days</p>
            </div>
            <div className="timer-box">
              <h3>{formatNumber(timeLeft.hours)}</h3>
              <p>Hours</p>
            </div>
            <div className="timer-box">
              <h3>{formatNumber(timeLeft.minutes)}</h3>
              <p>Mins</p>
            </div>
            <div className="timer-box">
              <h3>{formatNumber(timeLeft.seconds)}</h3>
              <p>Secs</p>
            </div>
          </div>

          <Button text="Order Now" />
        </div>

        {/* RIGHT IMAGE */}
        <div className="offer-right">
          <div className="offer-glow"></div>
          <img
            src="/assets/special-offer.png"
            alt="Special Offer"
            className="offer-image"
          />
        </div>
      </div>
    </section>
  );
};

export default SpecialOffer;