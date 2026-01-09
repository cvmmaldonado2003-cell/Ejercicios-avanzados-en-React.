import { useState, useEffect } from "react";

function RandomDog() {
  const [dogImage, setDogImage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dog.ceo/api/breeds/image/random")
      .then((response) => response.json())
      .then((data) => {
        setDogImage(data.message);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <h2>Perro Aleatorio 🐶</h2>

      {loading ? (
        <p>Cargando...</p>
      ) : (
        <img src={dogImage} alt="Perro aleatorio" width="300" />
      )}
    </div>
  );
}

export default RandomDog;
