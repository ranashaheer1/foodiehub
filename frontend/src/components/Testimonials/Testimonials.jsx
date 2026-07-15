import React from "react";
import "./Testimonials.css";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Regular Customer",
    rating: 5,
    text: "The food quality is amazing and delivery is always on time. FoodieHub has become my go-to for ordering meals every week!",
    avatar: "/assets/avatar-1.jpg",
  },
  {
    id: 2,
    name: "Ahmed Khan",
    role: "Food Blogger",
    rating: 5,
    text: "Best biryani I've had delivered to my door. The packaging keeps everything fresh and hot. Highly recommend to everyone!",
    avatar: "/assets/avatar-2.jpg",
  },
  {
    id: 3,
    name: "Emily Davis",
    role: "Working Professional",
    rating: 4,
    text: "Super convenient for my busy schedule. The app is easy to use and customer support is really responsive whenever needed.",
    avatar: "/assets/avatar-3.jpg",
  },
];

const Testimonials = () => {
  return (
    <section className="testimonials">
      <div className="testimonials-header">
        <span className="testimonials-badge">💬 Testimonials</span>
        <h2 className="testimonials-title">
          What Our <span className="highlight">Customers Say</span>
        </h2>
        <p className="testimonials-text">
          Real feedback from real customers who love ordering with us.
        </p>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((item, index) => (
          <div
            className="testimonial-card"
            key={item.id}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="testimonial-stars">
              {"★".repeat(item.rating)}
              {"☆".repeat(5 - item.rating)}
            </div>

            <p className="testimonial-text">"{item.text}"</p>

            <div className="testimonial-author">
              <img src={item.avatar} alt={item.name} />
              <div>
                <h4>{item.name}</h4>
                <p>{item.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;