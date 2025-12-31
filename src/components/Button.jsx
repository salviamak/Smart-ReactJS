import React from "react";
import { Link } from "react-router-dom";
import "./Button.css";

const Button = () => {
  return (
    <div className="button-box">
      {/* Utilise Link au lieu de button pour la navigation */}
      <Link to="/categories" className="nav-button">
        <div className="custom-button">
          Catégorie
        </div>
      </Link>
      
      <Link to="/produits" className="nav-button">
        <div className="custom-button">
          Produits
        </div>
      </Link>
      
      <Link to="/articles" className="nav-button">
        <div className="custom-button">
          Articles
        </div>
      </Link>
      
    </div>
    
  );
};

export default Button;