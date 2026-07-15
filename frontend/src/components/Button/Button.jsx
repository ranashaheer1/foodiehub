import React from "react";
import "./Button.css";

const Button = ({ text, variant = "solid", onClick, type = "button" }) => {
  return (
    <button
      type={type}
      className={`btn ${variant === "outline" ? "btn-outline" : "btn-solid"}`}
      onClick={onClick}
    >
      {text}
    </button>
  );
};

export default Button;