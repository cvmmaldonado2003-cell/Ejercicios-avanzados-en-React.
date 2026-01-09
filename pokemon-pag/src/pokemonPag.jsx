import { useEffect, useState } from "react";

function PokemonPagination() {
  const [pokemons, setPokemons] = useState([]);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    fetch(`https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=20`)
      .then((res) => res.json())
      .then((data) => {
        setPokemons(data.results);
        setLoading(false);
      });
  }, [offset]);

  return (
    <div className="container">
      <h2>Paginación de Pokémon :D</h2>

      {loading ? (
        <p>Cargandop</p>
      ) : (
        <ul className="list">
          {pokemons.map((pokemon) => (
            <li key={pokemon.name}>{pokemon.name}</li>
          ))}
        </ul>
      )}

      <div className="buttons">
        <button
          onClick={() => setOffset(offset - 20)}
          disabled={offset === 0}
        >
          c:Anterior
        </button>

        <button onClick={() => setOffset(offset + 20)}>
          Siguientec:
        </button>
      </div>
    </div>
  );
}

export default PokemonPagination;
