import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import products from "../data/products";
import { formatCurrency } from "../utils/storage";
import "./Shop.css";

function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = (searchParams.get("search") || "").trim();
  const queryCategory = searchParams.get("category") || "All";
  const categories = ["All", ...new Set(products.map((product) => product.category))];
  const selectedCategory = categories.includes(queryCategory) ? queryCategory : "All";
  const maximumPrice = Math.max(...products.map((product) => product.price), 0);
  const [sortOption, setSortOption] = useState("featured");
  const [minimumRating, setMinimumRating] = useState("0");
  const [priceLimit, setPriceLimit] = useState(maximumPrice);

  const updateCategory = (category) => {
    const next = new URLSearchParams(searchParams);
    if (category === "All") next.delete("category");
    else next.set("category", category);
    setSearchParams(next);
  };

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchQuery.toLowerCase();
    const result = products.filter((product) => {
      const matchesSearch = !normalizedSearch || `${product.name} ${product.category} ${product.description || ""}`.toLowerCase().includes(normalizedSearch);
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      const matchesPrice = product.price <= priceLimit;
      const matchesRating = product.rating >= Number(minimumRating);
      return matchesSearch && matchesCategory && matchesPrice && matchesRating;
    });

    if (sortOption === "price-low") result.sort((a, b) => a.price - b.price);
    if (sortOption === "price-high") result.sort((a, b) => b.price - a.price);
    if (sortOption === "rating") result.sort((a, b) => b.rating - a.rating);
    if (sortOption === "name") result.sort((a, b) => a.name.localeCompare(b.name));
    return result;
  }, [searchQuery, selectedCategory, priceLimit, minimumRating, sortOption]);

  const clearFilters = () => {
    setSearchParams({});
    setSortOption("featured");
    setMinimumRating("0");
    setPriceLimit(maximumPrice);
  };

  const hasActiveFilters = Boolean(searchQuery || selectedCategory !== "All" || Number(minimumRating) > 0 || priceLimit < maximumPrice);

  return (
    <main className="shop-page">
      <section className="shop-header">
        <div className="shop-container">
          <span className="shop-subtitle">The ShopEase collection</span>
          <h1>Find your next favourite</h1>
          <p>Browse the collection and filter by the things that matter to you.</p>
        </div>
      </section>

      <section className="shop-content">
        <div className="shop-container">
          <div className="shop-top">
            <div>
              <h2>{searchQuery ? `Results for “${searchQuery}”` : selectedCategory === "All" ? "All Products" : selectedCategory}</h2>
              <span className="product-count">{filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}</span>
            </div>
            <div className="sort-container">
              <label htmlFor="product-sort">Sort by</label>
              <select id="product-sort" value={sortOption} onChange={(event) => setSortOption(event.target.value)}>
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="name">Name: A to Z</option>
              </select>
            </div>
          </div>

          <div className="shop-layout">
            <aside className="shop-filters" aria-label="Product filters">
              <div className="filter-heading"><h3>Filters</h3><button type="button" onClick={clearFilters}>Clear all</button></div>
              <div className="filter-group">
                <h4>Category</h4>
                <div className="filter-category-list">
                  {categories.map((category) => (
                    <button key={category} type="button" className={selectedCategory === category ? "filter-category active" : "filter-category"} onClick={() => updateCategory(category)}>
                      <span>{category}</span><span>{category === "All" ? products.length : products.filter((product) => product.category === category).length}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="filter-group">
                <div className="filter-value-row"><h4>Maximum price</h4><strong>{formatCurrency(priceLimit)}</strong></div>
                <input aria-label="Maximum product price" type="range" min="0" max={maximumPrice} step="100" value={priceLimit} onChange={(event) => setPriceLimit(Number(event.target.value))} />
                <div className="filter-value-row"><span>{formatCurrency(0)}</span><span>{formatCurrency(maximumPrice)}</span></div>
              </div>
              <div className="filter-group">
                <h4>Customer rating</h4>
                <label className="rating-filter-label" htmlFor="rating-filter">Show products rated</label>
                <select id="rating-filter" value={minimumRating} onChange={(event) => setMinimumRating(event.target.value)}>
                  <option value="0">Any rating</option>
                  <option value="4">4 stars & above</option>
                  <option value="4.5">4.5 stars & above</option>
                </select>
              </div>
            </aside>

            <div className="shop-results">
              {hasActiveFilters && <div className="active-filters"><span>Filters applied</span><button type="button" onClick={clearFilters}>Reset filters ×</button></div>}
              {filteredProducts.length > 0 ? (
                <div className="shop-products-grid">
                  {filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
                </div>
              ) : (
                <div className="no-products">
                  <span aria-hidden="true">🔎</span>
                  <h2>No products found</h2>
                  <p>Try another search or clear some filters to see more products.</p>
                  <button type="button" onClick={clearFilters}>Clear filters</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Shop;
