import React, { useState, useEffect } from 'react';
import Articles from './Articles';
import {usePanier} from '../components/PanierContext'


import './Catalogue.css';

const Catalogue = () => {
  const [produits, setProduits] = useState([]);
  const [recherche, setRecherche] = useState('');
  const [chargement, setChargement] = useState(true);

  const { ajouter } = usePanier();

  useEffect(() => {
    const chargerProduits = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/produits');
        const data = await response.json();
        setProduits(Array.isArray(data) ? data : []);
      } catch (error) {
        console.log('Erreur :', error);
        alert('Erreur lors du chargement des produits');
      } finally {
        setChargement(false);
      }
    };

    chargerProduits();
  }, []);

  const produitsFiltres = produits.filter((p) =>
    (p.nom || '').toLowerCase().includes(recherche.toLowerCase())
  );

  const handleAddToCart = (item) => {
    ajouter(item);
    alert(`${item.titre} ajouté au panier`);
  };

  if (chargement) {
    return (
      <div className="catalogue-center">
        <p>Chargement...</p>
      </div>
    );
  }

  return (
    <div className="catalogue-container">
      <h1 className="catalogue-header">Catalogue Produits</h1>

      {/* Barre de recherche centrée */}
      <div className="search-container">
        <input
          type="text"
          placeholder="🔍 Rechercher un produit..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
          className="search-input"
        />
      </div>

      <p className="result-count">
        {produitsFiltres.length} produit(s) trouvé(s)
      </p>

      {/* Produits en 2 colonnes */}
      <div className="products-list">
        {produitsFiltres.map((item, index) => (
          <Articles
            key={item._id || index}
            item={item}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>
    </div>
  );
};

export default Catalogue;
