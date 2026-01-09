import { useState } from "react";
import axios from "axios";

function PokemonSearch() {
  const [name, setName] = useState("");
  const [pokemon, setPokemon] = useState(null);
  const [error, setError] = useState("");

  const searchPokemon = () => {
    if (name.trim() === "") return;

    setError("");
    setPokemon(null);

    const pokemonName = name.trim().toLowerCase();

    axios
      .get(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`)
      .then((response) => {
        setPokemon(response.data);
      })
      .catch(() => {
        setError("❌ Pokémon no encontrado. Intenta otro nombre.");
      });
  };

  return (
    <div className="container">
      <h2>Buscador de Pokémon ⚡</h2>

      <div className="search-box">
        <input
          type="text"
          placeholder="Ej: Pikachu"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button onClick={searchPokemon}>Buscar</button>
      </div>

      {error && <p className="error">{error}</p>}

      {pokemon && (
        <div className="card">
          <h3>{pokemon.name}</h3>
          <img src={pokemon.sprites.front_default} alt={pokemon.name} />
          <p>
            Tipo: {pokemon.types.map((t) => t.type.name).join(", ")}
          </p>
        </div>
      )}
    </div>
  );
}

export default PokemonSearch;
