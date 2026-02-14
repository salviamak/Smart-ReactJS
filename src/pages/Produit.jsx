import { useState } from "react";
import './Produit.css';

const Produit = ({ nom, prix, description, avis, imageUrl }) => {
  const [afficherDescription, setAfficherDescription] = useState(false);

  const toggleDescription = () => {
    setAfficherDescription(!afficherDescription);
  };

  return (
    <div className="produit-card">
      {/* Image */}
      <div className="produit-image">
        <img
          src={imageUrl || "/placeholder-image.jpg"}
          alt={nom || "Produit"}
        />
      </div>

      {/* Contenu */}
      <div className="produit-contenu">
        <h2 className="produit-nom">{nom || "Nom du Produit"}</h2>
        <h3 className="produit-prix">{prix ? `${prix}€` : "Prix indisponible"}</h3>

        {/* Bouton description */}
        <button className="btn-description" onClick={toggleDescription}>
          {afficherDescription ? "Masquer la description" : "Afficher la description"}
        </button>

        {afficherDescription && (
          <p className="produit-description">
            {description || "Description non disponible"}
          </p>
        )}

        {/* Avis */}
        <div className="produit-avis">
          <h4>Avis :</h4>
          <p>{avis || "Aucun avis pour le moment"}</p>
        </div>

        {/* Bouton Ajouter au panier */}
        <button className="btn-ajouter-panier">
          Ajouter au panier
        </button>
      </div>
    </div>
  );
};

export default Produit;
 