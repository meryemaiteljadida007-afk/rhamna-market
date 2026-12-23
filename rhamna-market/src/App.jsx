import { useState } from "react";
import { products } from "./data/products";

import Header from "./components/Header";
import Footer from "./components/Footer";
import SearchFilterBar from "./components/SearchFilterBar";
import ProductList from "./components/ProductList";
import ProductDetail from "./components/ProductDetail";

import "./styles/App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Toutes");
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [favorites, setFavorites] = useState([]);

  const categories = [
    "Toutes",
    ...new Set(products.map((product) => product.category)),
  ];

  const toggleFavorite = (productId) => {
    setFavorites((previousFavorites) =>
      previousFavorites.includes(productId)
        ? previousFavorites.filter((id) => id !== productId)
        : [...previousFavorites, productId]
    );
  };

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedCategory("Toutes");
    setOnlyAvailable(false);
    setOnlyFavorites(false);
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.origin.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "Toutes" ||
      product.category === selectedCategory;

    const matchesAvailability =
      !onlyAvailable || product.stock > 0;

    const matchesFavorites =
      !onlyFavorites || favorites.includes(product.id);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesAvailability &&
      matchesFavorites
    );
  });

  return (
    <div className="app-container">
      <Header
        totalProducts={products.length}
        visibleCount={filteredProducts.length}
        favoritesCount={favorites.length}
      />

      <SearchFilterBar
        categories={categories}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        onlyAvailable={onlyAvailable}
        onToggleAvailable={setOnlyAvailable}
        onlyFavorites={onlyFavorites}
        onToggleFavorites={setOnlyFavorites}
        onResetFilters={resetFilters}
      />

      <div className="catalog-layout">
        <ProductList
          products={filteredProducts}
          favorites={favorites}
          selectedProductId={selectedProduct?.id}
          onSelectProduct={setSelectedProduct}
          onToggleFavorite={toggleFavorite}
          onResetFilters={resetFilters}
        />

        <ProductDetail
          product={selectedProduct}
          isFavorite={
            selectedProduct
              ? favorites.includes(selectedProduct.id)
              : false
          }
          onToggleFavorite={toggleFavorite}
          onClose={() => setSelectedProduct(null)}
        />
      </div>

      <Footer totalCount={products.length} />
    </div>
  );
}

export default App;