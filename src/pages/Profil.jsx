import React, { useState } from "react";
import "./Profil.css";
import photoPro from "../assets/user.png";

const Profil = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profil, setProfil] = useState({
    nom: "",
    prenom: "",
    telephone: "",
    email: "",
    adresse: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfil({ ...profil, [name]: value });
  };

  return (
    <div className="containerProfil">
      <div className="avatarProfil">
        <img src={photoPro} alt="Avatar" />
      </div>

      <div className="infoProfil">
        {isEditing ? (
          <>
            <input
              name="nom"
              value={profil.nom}
              onChange={handleChange}
              placeholder="Nom"
            />
            <input
              name="prenom"
              value={profil.prenom}
              onChange={handleChange}
              placeholder="Prénom"
            />
            <input
              name="telephone"
              value={profil.telephone}
              onChange={handleChange}
              placeholder="Téléphone"
            />
            <input
              name="email"
              value={profil.email}
              onChange={handleChange}
              placeholder="Email"
            />
            <input
              name="adresse"
              value={profil.adresse}
              onChange={handleChange}
              placeholder="Adresse"
            />
          </>
        ) : (
          <>
            <h2>{profil.nom} {profil.prenom}</h2>
            <p><strong>Téléphone :</strong> {profil.telephone}</p>
            <p><strong>Email :</strong> {profil.email}</p>
            <p><strong>Adresse :</strong> {profil.adresse}</p>
          </>
        )}

        <button
          className="btnProfil"
          onClick={() => setIsEditing(!isEditing)}
        >
          {isEditing ? "Enregistrer" : "Modifier"}
        </button>
      </div>
    </div>
  );
};

export default Profil;
