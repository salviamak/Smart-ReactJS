import React from "react";
import { Link } from "react-router-dom";
import "./Button.css";




const Button = () => {
  return (
    <div className="button-box">

      {/* Utilise Link au lieu de button pour la navigation */}
  

      <Link to="/categorie" className="nav-button">
        <div className="custom-button">
          Categorie
        </div>
      </Link>
      
      <Link to="/produit" className="nav-button">
        <div className="custom-button">
          Produits
        </div>
      </Link>
      
      <Link to="/panier" className="nav-button">
        <div className="custom-button">
          Articles
        </div>
      </Link>
      
    </div>
    
  );
};

export default Button;