import React from 'react';
import Button from '../components/Button.jsx';
import Footer from '../components/Footer.jsx';       
import Catalogue from './Catalogue.jsx';
import { Panier } from '../components/Panier.jsx';


export const Home = () => {
    return (  
        <div> 
            <Button/>
            <Catalogue/>
            <Footer/>
        </div> 
    );
}