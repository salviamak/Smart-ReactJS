import React from "react";
import "./Inscription.css";

const Inscription = () => {
  return (
    <div className="inscriptionBox">
      <h1>Inscription</h1>
      <div className="inscriptionItem">
        <label htmlFor="nom">Noms</label>
        <input id="nom" className="inscriptionInput" type="text" placeholder="Noms" />

        <label htmlFor="prenom">Prénoms</label>
        <input id="prenom" className="inscriptionInput" type="text" placeholder="prénom" />

        <label htmlFor="tel">Téléphone</label>
        <input id="tel" className="inscriptionInput" type="tel" placeholder="Ex : +242 06 00 00 00" />

        <label htmlFor="email">Email</label>
        <input id="email" className="inscriptionInput" type="email" placeholder="Entrez votre email" />

        <label htmlFor="password">Mot de passe</label>
        <input id="password" className="inscriptionInput" type="password" placeholder="Mot de passe" />

        <label htmlFor="confirmPassword">Confirmer le mot de passe</label>
        <input id="confirmPassword" className="inscriptionInput" type="password" placeholder="Confirmez le mot de passe" />

        <button className="btnInscription">S’inscrire</button>
      </div>
    </div>
  );
};

export default Inscription;
