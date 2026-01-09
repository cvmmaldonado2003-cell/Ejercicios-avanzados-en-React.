import useFetch from "../hooks/useFetch";

function PokemonInfo() {
  const { data, loading, error } = useFetch(
    "https://pokeapi.co/api/v2/pokemon/pikachu"
  );

  return (
    <div className="card">
      <h3>PokeAPI ⚡</h3>
      {loading && <p>Cargando...</p>}
      {error && <p className="error">{error}</p>}
      {data && (
        <>
          <h4>{data.name}</h4>
          <img src={data.sprites.front_default} alt={data.name} />
          <p>Tipo: {data.types.map((t) => t.type.name).join(", ")}</p>
        </>
      )}
    </div>
  );
}

export default PokemonInfo;
