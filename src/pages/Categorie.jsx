import React from "react";
import "./Categorie.css";
import { categories } from "../data/Data";
import ImageShop from "../assets/shopping.png";

const Categorie = () => {
  return (
    <div className="categorieBox">
      <h1>Catégories</h1>

      <div className="categorieGrid">
        {categories.map((cat) => (
          <div key={cat.id} className="categorieCard">
            <img src={cat.image} alt={cat.nom} className="categorieImage" />
            <h2>{cat.nom}</h2>
            {cat.prix && <h3 className="prix">{cat.prix} €</h3>}
            <p>{cat.description}</p>

            <button className="btnCategorie">
              <img src={ImageShop} alt="Acheter" className="iconBtn" />
              Add
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categorie;
