
function SearchBar({ busqueda, setBusqueda }) {
  return (
    <div className="input-group mb-4">
      <span className="input-group-text">
        🔎
      </span>

      <input
        type="text"
        className="form-control"
        placeholder="Buscar eventos universitarios..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;
