import ProductCard from "./ProductCard";

function ProductList({
  products,
  favorites,
  selectedProductId,
  onSelectProduct,
  onToggleFavorite,
  onResetFilters,
}) {
  if (products.length === 0) {
    return (
      <section>
        <h2>Aucun produit trouvé</h2>
        <p>Aucun produit ne correspond à votre recherche.</p>

        <button onClick={onResetFilters}>
          Réinitialiser les filtres
        </button>
      </section>
    );
  }

  return (
    <section>
      <h2>Notre catalogue ({products.length} produits)</h2>

      <div className="products-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isFavorite={favorites.includes(product.id)}
            isSelected={selectedProductId === product.id}
            onSelectProduct={onSelectProduct}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductList;