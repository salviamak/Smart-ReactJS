  import React, { useState } from 'react';
   import shopping from '../assets/shopping.png';
  import './Articles.css';

  const Articles = ({ item, onAddToCart }) => {
    const[visible, setVisible] =useState(false);

    return (
      <div className="item-container">
        <img 
          src={item.image || 'https://via.placeholder.com/100'} 
          alt={item.nom}
          className="item-image"
        />
        <div className="item-info">
          <h3 className="item-designation">{item.nom}</h3>
          <p className="item-categorie">{item.categorie}</p>
          <p className="item-prix">{item.prix} €</p>

          <button onClick={()=>setVisible(!visible)}>Description</button>
          {visible &&<p className="item-description">
            {item.description}
          </p>}

          <p className="item-stock">Stock: {item.stock}</p>
          <button 
            onClick={() => onAddToCart(item)}
            className="add-to-cart-button"
          >
            Ajout au Panier
          </button>
        </div>
      </div>
    );
  };

  export default Articles;
