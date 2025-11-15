import React from 'react';
import photoImage from '../assets/photo1.png';
import './Card.css';

const Card = () => {
  return (
    <div className="cardbox">
      <div className="card">
        <img src={photoImage} alt="Bannière" className="card-image" />
        <div className="card-content">
          <h3 className="card-title">Produit en vedette</h3>
          <p className="card-description">
            Découvrez notre sélection exclusive avec une qualité exceptionnelle.
          </p>
          <button className="card-button">Découvrir</button>
        </div>
      </div>
    </div>
  );
};

export default Card;
