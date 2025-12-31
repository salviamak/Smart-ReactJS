    import React, { useState } from 'react';
    import { useNavigate } from 'react-router-dom';
    import logo from '../assets/logo.png';
    import user from '../assets/user.png';
    import shopping from '../assets/shopping.png';
    import connexion from '../assets/connexion.png'
    import './Header.css';


    const Header = ({ cartItemsCount = 0, userName = null }) => {
      const [isMenuOpen, setIsMenuOpen] = useState(false);
      const navigate = useNavigate();

        const goToConnexionInscription = () => {
        navigate('/connexion');
      };

      const goToProfil = () => {
        navigate('/profil');
      };

      const goToPanier = () => {
        navigate('/panier');
      };

      return (
        <header className="header">
          <div className="header-container">
            {/* Logo */}
            <div className="logo" onClick={() => navigate('/')}>
              <img src={logo} alt="Logo du site" className="logo-image" />
            </div>

            {/* Menu mobile */}
            <button
              className="menu-toggle"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Menu"
              type="button"
            >
              <span className="menu-bar"></span>
              <span className="menu-bar"></span>
              <span className="menu-bar"></span>
            </button>

            {/* Icônes utilisateur et panier */}
            <div className={`user-actions ${isMenuOpen ? 'user-actions--open' : ''}`}>
              {userName && <span className="user-greeting">Bonjour, {userName}</span>}

              <button
                className="icon-button user-button"
                onClick={goToConnexionInscription}
                aria-label="Connexion"
                type="button"
              >
                <img src={connexion} alt="Icône utilisateur" className="icon-user" />
                <span className="button-tooltip">Connexion</span>
              </button>

              <button
                className="icon-button user-button"
                onClick={goToProfil}
                aria-label="Profil"
                type="button"
              >
                <img src={user} alt="Icône utilisateur" className="icon-user" />
                <span className="button-tooltip">Profil</span>
              </button>

              

              <button
                className="icon-button cart-button"
                onClick={goToPanier}
                aria-label="Panier"
                type="button"
              >
                <img src={shopping} alt="Icône panier" className="icon-shopping" />
                {cartItemsCount > 0 && (
                  <span className="cart-count">
                    {cartItemsCount > 99 ? '99+' : cartItemsCount}
                  </span>
                )}
                <span className="button-tooltip">Panier</span>
              </button>
            </div>

            {isMenuOpen && (
              <div className="menu-overlay" onClick={() => setIsMenuOpen(false)}></div>
            )}
          </div>
        </header>
      );
    };

    export default Header;
