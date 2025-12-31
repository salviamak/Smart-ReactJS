import React, { useState } from "react";
import "./Panier.css";
import { usePanier } from "./PanierContext";

export const Panier = () => {
  const {
    panier,
    modifierQuantite,
    viderPanier,
    calculerTotal,
    nombreArticles,
  } = usePanier();

  const [livraison, setLivraison] = useState({
    Adresse: "",
    Telephone: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLivraison((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  if (panier.length === 0) {
    return (
      <div className="panier-container">
        <h1>Votre panier est vide</h1>
      </div>
    );
  }

  return (
    <div className="panier-container">
      <h1>Panier ({nombreArticles()})</h1>

      {panier.map((item) => (
        <div key={item._id} className="panier-item">
          <div className="item-info">
            <img
              src={item.image || "https://via.placeholder.com/100"}
              alt={item.nom}
            />
            <h3>{item.nom}</h3>
            <p>{item.prix} € l'unité</p>
          </div>

          <div className="item-actions">
            <button
              onClick={() => modifierQuantite(item._id, item.quantite - 1)}
              disabled={item.quantite <= 1}
            >
              -
            </button>

            <span className="quantite">{item.quantite}</span>

            <button
              onClick={() => modifierQuantite(item._id, item.quantite + 1)}
            >
              +
            </button>
          </div>

          <div className="item-total">
            <p>{(item.prix * item.quantite).toFixed(2)} €</p>
          </div>
        </div>
      ))}

      {/* Livraison */}
      <div className="livraison">
        <h3>Livraison</h3>

        <input
          type="text"
          name="Adresse"
          placeholder="Adresse de livraison"
          value={livraison.Adresse}
          onChange={handleChange}
        />

        <input
          type="tel"
          name="Telephone"
          placeholder="Téléphone"
          value={livraison.Telephone}
          onChange={handleChange}
        />
      </div>

      <div className="panier-total">
        <h2>Total : {calculerTotal().toFixed(2)} €</h2>
        <div className="item-panier">
          <button onClick={viderPanier}>Vider le panier</button>
          <button onClick={viderPanier}>Commander</button>
        </div>
      </div>
    </div>
  );
};
