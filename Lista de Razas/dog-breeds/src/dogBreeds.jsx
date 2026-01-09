import { useEffect, useState } from "react";

function DogBreeds() {
  const [breeds, setBreeds] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dog.ceo/api/breeds/list/all")
      .then((response) => response.json())
      .then((data) => {
        const breedsList = Object.keys(data.message);
        setBreeds(breedsList);
        setLoading(false);
      });
  }, []);

  return (
    <div className="container">
      <h2>Lista de Razas de Perros 🐶</h2>

      {loading ? (
        <p>Cargando...</p>
      ) : (
        <ul className="breed-list">
          {breeds.map((breed) => (
            <li key={breed}>{breed}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default DogBreeds;
