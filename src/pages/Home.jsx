import React from 'react';
import SearchBar from '../components/SearchBar.jsx';
import Button from '../components/Button.jsx';
import Categorie from './Categorie.jsx';
import Footer from '../components/Footer.jsx';       
const Home = () => {
    return (  
        <div>
          
            <SearchBar/>
            <Button/>
            <Categorie/>
            <Footer/>
        </div> 

    );
}
 
export default Home;