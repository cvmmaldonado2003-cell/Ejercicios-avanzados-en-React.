import { useEffect, useState } from "react";

function DogFilter() {
  const [breed, setBreed] = useState("bulldog");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://dog.ceo/api/breed/${breed}/images/random`)
      .then((res) => res.json())
      .then((data) => {
        setImage(data.message);
        setLoading(false);
      });
  }, [breed]);

  return (
    <div className="container">
      <h2>Filtro por Raza de Perros 🐕</h2>

      <select value={breed} onChange={(e) => setBreed(e.target.value)}>
        <option value="bulldog">Bulldog</option>
        <option value="labrador">Labrador</option>
        <option value="poodle">Poodle</option>
        <option value="husky">Husky</option>
        <option value="beagle">Beagle</option>
      </select>

      {loading ? (
        <p>Cargando...</p>
      ) : (
        image && <img src={image} alt={breed} />
      )}
    </div>
  );
}

export default DogFilter;
