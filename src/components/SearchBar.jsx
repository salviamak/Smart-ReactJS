import React from 'react';
import './SearchBar.css';

const SearchBar = () => {
    return ( 
        <div className="search-bar">
            <input 
                type="text" 
                className="search-input" 
                placeholder="Rechercher des produits..." 
            />
            <button className="search-button" type="submit">
                Rechercher
            </button>
        </div>  
     );
}
 
export default SearchBar;
