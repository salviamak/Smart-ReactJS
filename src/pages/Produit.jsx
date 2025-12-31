import { useState } from "react";

const Produit = ({nom, prix, description, avis, imageUrl}) => {
    const [afficherDescription, setAfficherDescription] = useState(false);

    const toggleDescription = () => {
        setAfficherDescription(!afficherDescription);
    };

    return ( 
        <div className="produit-box">
            <div className="produit-card">
                <div className="produit-image">
                    <img 
                        src={imageUrl || "/placeholder-image.jpg"}
                        alt={nom || "produit"} 
                    />
                </div>
                <div className="produit-contenaire">
                    <h2 className="produit-name">{nom || "Nom du Produit"}</h2>
                    <h3 className="produit-prix">{prix ? `${prix}€` : "Prix non disponible"}</h3>
                    
                    <button onClick={toggleDescription} className="btn-description">
                        {afficherDescription ? "Masquer la description" : "Afficher la description"}
                    </button>
                    
                    {afficherDescription && (
                        <p className="produit-description">
                            {description || "Description du produit"} 
                        </p>
                    )}
                    
                    {/*<div className="produi-avis">
                        <h4>Avis :</h4>
                    </div>
                    <p>{avis || "Aucun avis pour le moment"}</p> */}
                </div>
            </div>
        </div>
    );
}

export default Produit;