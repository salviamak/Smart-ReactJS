      import React from "react";
      import { BrowserRouter, Routes, Route } from "react-router-dom";
      import Header from "./components/Header.jsx";
      import Profil from "./pages/Profil.jsx";
      import {Home} from "./pages/Home.jsx";
      import {Panier} from "./components/Panier.jsx";
      import Produit from "./pages/Produit.jsx";
      import Catalogue from "./pages/Catalogue.jsx";
      import { PanierProvider } from "./components/PanierContext.jsx";
      import ConnexionInscription from "./pages/ConnexionInscription.jsx";
import Categorie from "./pages/Categorie.jsx";

      function App() {
        return (
          
            <BrowserRouter>
            <PanierProvider>
              <Header />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/connexion" element={<ConnexionInscription />} />
                <Route path="/panier" element={<Panier />} />
                <Route path="/catalogue" element={<Catalogue />} />
                <Route path="/produit" element={<Produit />} /> {/* Ajout d'un paramètre ID */}
                <Route path="/profil" element={<Profil />} />
                <Route path="/categorie" element={<Categorie />}/>
              </Routes>
              </PanierProvider>
            </BrowserRouter>
        
        );
      }

      export default App;