import styles from "./ProductDetail.module.css";

function ProductDetail({
  product,
  isFavorite,
  onToggleFavorite,
  onClose,
}) {
  if (!product) {
    return (
      <aside className={styles.empty}>
        <h3>Détails du produit</h3>
        <p>Sélectionnez un produit pour voir ses détails.</p>
      </aside>
    );
  }

  const stockStyle = {
    color: product.stock > 0 ? "#218838" : "#dc3545",
    fontWeight: "bold",
  };

  return (
    <aside className={styles.detail}>
      <h2>Détails du produit</h2>

      <p className={styles.category}>{product.category}</p>

      <h3>{product.name}</h3>

      <p>{product.description}</p>

      <p>
        <strong>Origine :</strong> {product.origin}
      </p>

      <p>
        <strong>Note :</strong> ⭐ {product.rating} / 5
      </p>

      <p className={styles.price}>{product.price} MAD</p>

      <p style={stockStyle}>
        {product.stock > 0
          ? `Disponible (${product.stock} en stock)`
          : "Rupture de stock"}
      </p>

      <button
        onClick={() => onToggleFavorite(product.id)}
        className={styles.favoriteButton}
      >
        {isFavorite ? "❤️ Retirer des favoris" : "♡ Ajouter aux favoris"}
      </button>

      <button onClick={onClose} className={styles.closeButton}>
        Fermer
      </button>
    </aside>
  );
}

export default ProductDetail;