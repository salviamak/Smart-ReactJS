import { createContext, useContext, useState, useEffect } from "react";

export const PanierContext = createContext();

export const PanierProvider = ({ children }) => {
  const [panier, setPanier] = useState(() => {
    try {
      const saved = localStorage.getItem('panier_items_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('panier_items_v1', JSON.stringify(panier));
  }, [panier]);

  const ajouter = (product) => {
    setPanier(prev => {
      const found = prev.find(p => p._id === product._id);
      if (found) {
        return prev.map(p =>
          p._id === product._id
            ? { ...p, quantite: p.quantite + 1 }
            : p
        );
      }
      return [...prev, { ...product, quantite: 1 }];
    });
  };

  const modifierQuantite = (id, quantite) => {
    setPanier(prev =>
      prev.map(p =>
        p._id === id ? { ...p, quantite: Math.max(1, quantite) } : p
      )
    );
  };

  const viderPanier = () => setPanier([]);

  const calculerTotal = () =>
    panier.reduce((s, p) => s + p.prix * p.quantite, 0);

  const nombreArticles = () =>
    panier.reduce((s, p) => s + p.quantite, 0);

  return (
    <PanierContext.Provider value={{
      panier,
      ajouter,
      modifierQuantite,
      viderPanier,
      calculerTotal,
      nombreArticles
    }}>
      {children}
    </PanierContext.Provider>
  );
};

export const usePanier = () => {
  const context = useContext(PanierContext);
  if (!context) {
    throw new Error("usePanier doit être utilisé dans PanierProvider");
  }
  return context;
};
