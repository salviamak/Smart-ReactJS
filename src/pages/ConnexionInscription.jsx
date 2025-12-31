import React, { useState } from "react";
import "./ConnexionInscription.css";


export const ConnexionInscription = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  return (
    <div className="authWrapper">
      <div className="authContainer">
        
        {/* Connexion */}
        <div className="authBox">
          <h2>Connexion</h2>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <a href="#" className="link">Mot de passe oublié</a>
          <button className="btn">Connexion</button>
        </div>

        <div className="divider" />

        {/* Inscription */}
        <div className="authBox">
          <h2>Inscription</h2>
          <input type="text" placeholder="Noms" />
          <input type="text" placeholder="Prénoms" />
          <input type="tel" placeholder="Téléphone" />
          <input type="email" placeholder="Email" />
          <input type="password" placeholder="Mot de passe" />
          <input type="password" placeholder="Confirmer MdP" />
          <button className="btn">S’inscrire</button>
        </div>
      </div>
    </div>
  );
};


