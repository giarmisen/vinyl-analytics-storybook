import React from "react";
import "./Button.css";

export const Button = ({ variant = "primary", size = "md", label, disabled = false, onClick }) => (
  <button className={`btn btn--${variant} btn--${size}`} disabled={disabled} onClick={onClick}>
    {label}
  </button>
);
