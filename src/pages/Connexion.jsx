import React from "react";
import "./Connexion.css";

const Connexion = () => {
  return (
    <div className="connexionBox">
      <h1>Connexion</h1>

      <div className="connexion-item">
        <label className="item-connexion">Email</label>
        <input
          className="connexionInput"
          type="text"
          placeholder="Email"
        />

        <label className="item-connexion">Mot de passe</label>
        <input
          className="connexionInput"
          type="password"
          placeholder="Mot de passe"
        />

        <a href="#" className="forgot">Forget</a>
        <a href="#" className="register">S’inscrire</a>

        <button className="btnConnexion">Connexion</button>
      </div>
    </div>
  );
};

export default Connexion;
