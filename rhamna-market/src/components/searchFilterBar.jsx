function SearchFilterBar({
  categories,
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  onlyAvailable,
  onToggleAvailable,
  onlyFavorites,
  onToggleFavorites,
  onResetFilters,
}) {
  return (
    <section className="filters-bar">
      <h2>Rechercher un produit</h2>

      <input
        type="text"
        placeholder="Chercher par nom, catégorie ou origine..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          marginBottom: "15px",
        }}
      />

      <h3>Catégories</h3>

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            style={{
              padding: "9px 15px",
              border: "none",
              borderRadius: "20px",
              background:
                selectedCategory === category ? "#245c43" : "#e5eae6",
              color:
                selectedCategory === category ? "white" : "#26332b",
            }}
          >
            {category}
          </button>
        ))}
      </div>

      <div style={{ marginTop: "20px" }}>
        <label style={{ display: "block", marginBottom: "10px" }}>
          <input
            type="checkbox"
            checked={onlyAvailable}
            onChange={(e) => onToggleAvailable(e.target.checked)}
          />
          {" "}En stock uniquement
        </label>

        <label style={{ display: "block" }}>
          <input
            type="checkbox"
            checked={onlyFavorites}
            onChange={(e) => onToggleFavorites(e.target.checked)}
          />
          {" "}Favoris uniquement
        </label>
      </div>

      <button
        onClick={onResetFilters}
        style={{
          marginTop: "15px",
          padding: "10px 18px",
          background: "#dce5de",
          border: "none",
          borderRadius: "8px",
        }}
      >
        Réinitialiser
      </button>
    </section>
  );
}

export default SearchFilterBar;