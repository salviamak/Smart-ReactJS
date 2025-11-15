// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Profil from "./pages/Profil.jsx";
import Home from "./pages/Home.jsx";
import Panier from "./components/Panier.jsx";
import Categorie from "./pages/Categorie.jsx";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profil" element={<Profil />} />
        <Route path="/panier" element={<Panier />} />
        <Route path="/Categorie" element={<Categorie/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
