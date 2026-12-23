import styles from "./ProductCard.module.css";

function ProductCard({
  product,
  isFavorite,
  isSelected,
  onSelectProduct,
  onToggleFavorite,
}) {
  const stockStyle = {
    backgroundColor:
      product.stock === 0
        ? "#dc3545"
        : product.stock <= 5
        ? "#f0ad4e"
        : "#28a745",
    color: "white",
    padding: "5px 10px",
    borderRadius: "6px",
    display: "inline-block",
    fontSize: "13px",
  };

  return (
    <article
      className={`${styles.card} ${isSelected ? styles.selected : ""}`}
    >
      <span style={stockStyle}>
        {product.stock === 0
          ? "Rupture de stock"
          : product.stock <= 5
          ? `Stock faible : ${product.stock}`
          : `En stock : ${product.stock}`}
      </span>

      <p className={styles.category}>{product.category}</p>

      <h3>{product.name}</h3>

      <p>📍 Origine : {product.origin}</p>

      <p>⭐ {product.rating} / 5</p>

      <p className={styles.price}>{product.price} MAD</p>

      <p>{product.badge}</p>

      <div className={styles.actions}>
        <button onClick={() => onSelectProduct(product)}>
          Voir détails
        </button>

        <button
          onClick={() => onToggleFavorite(product.id)}
          className={isFavorite ? styles.favoriteActive : ""}
        >
          {isFavorite ? "❤️ Favori" : "♡ Favori"}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;