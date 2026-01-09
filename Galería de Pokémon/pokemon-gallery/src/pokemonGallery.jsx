import { useEffect, useState } from "react";

function PokemonGallery() {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=20")
      .then((res) => res.json())
      .then((data) => {
        const requests = data.results.map((pokemon) =>
          fetch(pokemon.url).then((res) => res.json())
        );

        Promise.all(requests).then((results) => {
          setPokemons(results);
          setLoading(false);
        });
      });
  }, []);

  return (
    <div className="container">
      <h2>Galería de Pokémon 🧩</h2>

      {loading ? (
        <p>Cargando...</p>
      ) : (
        <div className="grid">
          {pokemons.map((pokemon) => (
            <div className="card" key={pokemon.id}>
              <img
                src={pokemon.sprites.front_default}
                alt={pokemon.name}
              />
              <h4>#{pokemon.id}</h4>
              <p>{pokemon.name}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PokemonGallery;
