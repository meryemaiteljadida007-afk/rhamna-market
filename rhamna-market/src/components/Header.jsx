function Header({ totalProducts, visibleCount, favoritesCount }) {
  return (
    <header className="header">
      <div>
        <h1>RHAMNA MARKET</h1>
        <p>Découvrez les trésors de la région de Rhamna</p>
      </div>

      <div className="header-stats">
        <div className="stat">
          <span>Produits affichés</span>
          <strong>{visibleCount} / {totalProducts}</strong>
        </div>

        <div className="stat">
          <span>Mes favoris</span>
          <strong>❤️ {favoritesCount}</strong>
        </div>
      </div>
    </header>
  );
}

export default Header;