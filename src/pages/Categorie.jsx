import React, { useState, useEffect } from "react";
import Articles from "./Articles";
import { usePanier } from "../components/PanierContext";
import "./Categorie.css";

const Categorie = () => {
  const [produits, setProduits] = useState([]);
  const [recherche, setRecherche] = useState("");
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [categorieActive, setCategorieActive] = useState("");

  const { ajouter } = usePanier();

  // Récupérer toutes les catégories disponibles
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/produits/categories/list")
;
        if (!response.ok) throw new Error(`Erreur API: ${response.status}`);
        const data = await response.json();
        setCategories(data);
        // Sélectionner la première catégorie par défaut
        if (data.length > 0) {
          setCategorieActive(data[0].nom || data[0]);
        }
      } catch (error) {
        console.error("Erreur lors du fetch des catégories :", error);
      }
    };

    fetchCategories();
  }, []);

  // Récupérer les produits de la catégorie active
  useEffect(() => {
    if (!categorieActive) return;

    const fetchProduits = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `http://localhost:3000/api/produits/${categorieActive}`
        );
        if (!response.ok) {
          throw new Error(`Erreur API: ${response.status}`);
        }
        const data = await response.json();
        setProduits(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Erreur lors du fetch API :", error);
        setProduits([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProduits();
  }, [categorieActive]);

  const produitsFiltres = produits.filter((p) =>
    (p.nom || "").toLowerCase().includes(recherche.toLowerCase())
  );

  const handleAddToCart = (item) => {
    ajouter(item);
    alert(`${item.nom} ajouté au panier`);
  };

  // Fonction pour changer de catégorie
  const changerCategorie = (categorie) => {
    setCategorieActive(categorie);
    setRecherche(""); // Réinitialiser la recherche
  };

  if (loading && produits.length === 0) 
    return <p className="loading">Chargement...</p>;

  return (
    <div className="categorie-container">
      {/* Navigation entre catégories */}
      <div className="categories-nav">
        <h1>Nos Catégories</h1>
        <div className="categories-buttons">
          {categories.map((cat, index) => (
            <button
              key={index}
              className={`categorie-btn ${
                (typeof cat === 'object' ? cat.nom : cat) === categorieActive 
                  ? 'active' 
                  : ''
              }`}
              onClick={() => 
                changerCategorie(typeof cat === 'object' ? cat.nom : cat)
              }
            >
              {typeof cat === 'object' ? cat.nom : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Titre de la catégorie active */}
      <h2 className="categorie-titre">
        {categorieActive} ({produitsFiltres.length} produits)
      </h2>

      {/* Barre de recherche */}
      <input
        type="text"
        placeholder={`🔍 Rechercher dans ${categorieActive}...`}
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
        className="search-input"
      />

      {/* Liste des produits */}
      {produitsFiltres.length === 0 && !loading && (
        <p>Aucun produit trouvé dans cette catégorie.</p>
      )}

      <div className="produits-grid">
        {produitsFiltres.map((item, i) => (
          <Articles
            key={item._id || i}
            item={item}
            onAddToCart={() => handleAddToCart(item)}
          />
        ))}
      </div>
    </div>
  );
};

export default Categorie;