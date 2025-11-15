import React from "react";
import "./Button.css";

const Button = () => {
  return (
    <div className="button-box">
      <button className="custom-button">Catégorie</button>
      <button className="custom-button">Produits</button>
      <button className="custom-button">Articles</button>
    </div>
  );
};

export default Button;
