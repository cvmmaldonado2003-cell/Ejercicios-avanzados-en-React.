import useFetch from "../hooks/useFetch";

function DogImage() {
  const { data, loading, error } = useFetch(
    "https://dog.ceo/api/breeds/image/random"
  );

  return (
    <div className="card">
      <h3>Dog API 🐶</h3>
      {loading && <p>Cargando...</p>}
      {error && <p className="error">{error}</p>}
      {data && <img src={data.message} alt="dog" />}
    </div>
  );
}

export default DogImage;
