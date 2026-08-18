import { useState } from "react";
import { FiSearch } from "react-icons/fi";

import ProductCard from "../components/ProductCard";
import products from "../data/products";

import "./Shop.css";

function Shop() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOption, setSortOption] = useState("featured");

  // Get categories automatically
  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  // Filter products
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort(
    (a, b) => {
      switch (sortOption) {
        case "price-low":
          return a.price - b.price;

        case "price-high":
          return b.price - a.price;

        case "rating":
          return b.rating - a.rating;

        case "name":
          return a.name.localeCompare(b.name);

        default:
          return 0;
      }
    }
  );

  return (
    <main className="shop-page">

      {/* =========================
          SHOP HEADER
      ========================= */}

      <section className="shop-header">

        <div className="shop-container">

          <span className="shop-label">
            Explore Our Collection
          </span>

          <h1>
            Shop All Products
          </h1>

          <p>
            Discover our collection of quality products
            at amazing prices.
          </p>

        </div>

      </section>


      {/* =========================
          PRODUCTS SECTION
      ========================= */}

      <section className="shop-products-section">

        <div className="shop-container">

          {/* Search */}
          <div className="shop-search">

            <FiSearch />

            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
            />

          </div>


          {/* Category Filters */}
          <div className="category-filters">

            <span className="filter-label">
              Categories:
            </span>

            <div className="category-buttons">

              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={
                    selectedCategory === category
                      ? "category-button active"
                      : "category-button"
                  }
                  onClick={() =>
                    setSelectedCategory(category)
                  }
                >
                  {category}
                </button>
              ))}

            </div>

          </div>


          {/* Products Header */}
          <div className="shop-products-header">

            <div>
              <h2>
                {searchTerm ||
                selectedCategory !== "All"
                  ? "Filtered Products"
                  : "All Products"}
              </h2>

              <span>
                {sortedProducts.length} Products
              </span>
            </div>


            {/* Sort */}
            <div className="sort-container">

              <label htmlFor="sort">
                Sort By:
              </label>

              <select
                id="sort"
                value={sortOption}
                onChange={(event) =>
                  setSortOption(event.target.value)
                }
              >
                <option value="featured">
                  Featured
                </option>

                <option value="price-low">
                  Price: Low to High
                </option>

                <option value="price-high">
                  Price: High to Low
                </option>

                <option value="rating">
                  Rating: High to Low
                </option>

                <option value="name">
                  Name: A to Z
                </option>
              </select>

            </div>

          </div>


          {/* Products */}
          {sortedProducts.length > 0 ? (

            <div className="shop-products-grid">

              {sortedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}

            </div>

          ) : (

            <div className="no-products">

              <div className="no-products-icon">
                🔍
              </div>

              <h3>
                No Products Found
              </h3>

              <p>
                No products match your current
                search and category filters.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("All");
                  setSortOption("featured");
                }}
              >
                Clear Filters
              </button>

            </div>

          )}

        </div>

      </section>

    </main>
  );
}

export default Shop;