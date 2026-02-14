import Categorie from "../components/Categorie"

export default function Informatique() {
  return (
    <Categorie
      titre="💻 Informatique"
      apiUrl="http://localhost:3000/api/produits/informatique"
    />
  )
}
