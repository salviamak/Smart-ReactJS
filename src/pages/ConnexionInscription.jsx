import React, { useState } from 'react'
import './ConnexionInscription.css';

const ConnexionInscription = () => {

  const [mode, setMode] = useState("connexion")

  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    motDePasse: "",
    confirmMotDePasse: ""
  })

  const [erreurs, setErreurs] = useState({})
  const [message, setMessage] = useState("")

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData(prev => ({
      ...prev,
      [name]: value
    }))

    if (erreurs[name]) {
      setErreurs(prev => ({ ...prev, [name]: "" }))
    }
  }

  const validation = () => {
    let newErrors = {}

    if (!formData.email) newErrors.email = "Email obligatoire"
    else if (!formData.email.includes("@")) newErrors.email = "Email invalide"

    if (!formData.motDePasse) newErrors.motDePasse = "Mot de passe obligatoire"
    else if (formData.motDePasse.length < 8)
      newErrors.motDePasse = "Minimum 8 caractères"
    else if (!/[0-9]/.test(formData.motDePasse))
      newErrors.motDePasse = "Ajoute un chiffre"
    else if (!/[a-zA-Z]/.test(formData.motDePasse))
      newErrors.motDePasse = "Ajoute une lettre"

    if (mode === "inscription") {
      if (!formData.nom) newErrors.nom = "Nom obligatoire"
      if (!formData.prenom) newErrors.prenom = "Prénom obligatoire"

      if (formData.motDePasse !== formData.confirmMotDePasse)
        newErrors.confirmMotDePasse = "Les mots de passe ne correspondent pas"
    }

    setErreurs(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validation()) return

    setMessage(
      mode === "connexion"
        ? "Connexion réussie"
        : "Inscription réussie"
    )
  }

  return (
    <div className="auth-container">

      <h2>{mode === "connexion" ? "Connexion" : "Inscription"}</h2>

      <form onSubmit={handleSubmit}>

        {mode === "inscription" && (
          <>
            <input name="nom" placeholder="Nom" value={formData.nom} onChange={handleChange} />
            <span>{erreurs.nom}</span>

            <input name="prenom" placeholder="Prénom" value={formData.prenom} onChange={handleChange} />
            <span>{erreurs.prenom}</span>

            <input name="telephone" placeholder="Téléphone" value={formData.telephone} onChange={handleChange} />
          </>
        )}

        <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
        <span>{erreurs.email}</span>

        <input type="password" name="motDePasse" placeholder="Mot de passe" value={formData.motDePasse} onChange={handleChange} />
        <span>{erreurs.motDePasse}</span>

        {mode === "inscription" && (
          <>
            <input type="password" name="confirmMotDePasse" placeholder="Confirmer mot de passe" value={formData.confirmMotDePasse} onChange={handleChange} />
            <span>{erreurs.confirmMotDePasse}</span>
          </>
        )}

        <button type="submit">
          {mode === "connexion" ? "Se connecter" : "S'inscrire"}
        </button>
      </form>

      <p className="success">{message}</p>

      <button className="switch" onClick={() => setMode(mode === "connexion" ? "inscription" : "connexion")}>
        {mode === "connexion" ? "Créer un compte" : "Déjà un compte ?"}
      </button>

    </div>
  )
}

export default ConnexionInscription;
