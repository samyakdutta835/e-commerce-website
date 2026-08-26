import { useState } from "react";

import ProductCard from "../components/ProductCard";

import products from "../data/products";

import "./Shop.css";




function Shop() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const [sortOption, setSortOption] =
    useState("default");

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minRating, setMinRating] = useState("All");


  // Get unique categories
  const categories = [
    "All",
    ...new Set(
      products.map((product) => product.category)
    ),
  ];


  // =========================
  // FILTER PRODUCTS
  // =========================

  let filteredProducts = products.filter(
    (product) => {

      const matchesSearch =
        product.name
          .toLowerCase()
          .includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory;


      const matchesMinPrice =
        minPrice === "" ||
        product.price >= Number(minPrice);


      const matchesMaxPrice =
        maxPrice === "" ||
        product.price <= Number(maxPrice);


      const matchesRating =
        minRating === "All" ||
        product.rating >= Number(minRating);


      return (
        matchesSearch &&
        matchesCategory &&
        matchesMinPrice &&
        matchesMaxPrice &&
        matchesRating
      );
    }
  );


  // =========================
  // SORT PRODUCTS
  // =========================

  if (sortOption === "low-high") {
    filteredProducts = [
      ...filteredProducts,
    ].sort((a, b) => a.price - b.price);
  }

  if (sortOption === "high-low") {
    filteredProducts = [
      ...filteredProducts,
    ].sort((a, b) => b.price - a.price);
  }

  if (sortOption === "rating") {
    filteredProducts = [
      ...filteredProducts,
    ].sort((a, b) => b.rating - a.rating);
  }


  // =========================
  // CLEAR FILTERS
  // =========================

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("All");
    setSortOption("default");

    setMinPrice("");
    setMaxPrice("");
    setMinRating("All");
  };


  return (
    <main className="shop-page">

      <div className="shop-container">

        {/* HEADER */}

        <div className="shop-header">

          <h1>
            Shop Products
          </h1>

          <p>
            Discover products you'll love.
          </p>

        </div>


        {/* =========================
            FILTER SECTION
        ========================= */}

        <div className="shop-filters">

          {/* Search */}

          <div className="shop-search">

            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
            />

          </div>


          {/* Category */}

          <div className="shop-category-filter">

            <select
              value={selectedCategory}
              onChange={(event) =>
                setSelectedCategory(event.target.value)
              }
            >

              {categories.map((category) => (

                <option
                  key={category}
                  value={category}
                >
                  {category}
                </option>

              ))}

            </select>

          </div>

          {/* Minimum Price */}

          <div className="shop-price-filter">

            <input
              type="number"
              placeholder="Min Price"
              value={minPrice}
              min="0"
              onChange={(event) =>
                setMinPrice(event.target.value)
              }
            />

          </div>


          {/* Maximum Price */}

          <div className="shop-price-filter">

            <input
              type="number"
              placeholder="Max Price"
              value={maxPrice}
              min="0"
              onChange={(event) =>
                setMaxPrice(event.target.value)
              }
            />

          </div>


          {/* Rating */}

          <div className="shop-rating-filter">

            <select
              value={minRating}
              onChange={(event) =>
                setMinRating(event.target.value)
              }
            >

              <option value="All">
                All Ratings
              </option>

              <option value="4.5">
                4.5★ & Above
              </option>

              <option value="4">
                4★ & Above
              </option>

              <option value="3">
                3★ & Above
              </option>

            </select>

          </div>


          {/* Sort */}

          <div className="shop-sort">

            <select
              value={sortOption}
              onChange={(event) =>
                setSortOption(event.target.value)
              }
            >

              <option value="default">
                Sort By
              </option>

              <option value="low-high">
                Price: Low to High
              </option>

              <option value="high-low">
                Price: High to Low
              </option>

              <option value="rating">
                Highest Rated
              </option>

            </select>

          </div>


          {/* Clear */}

          <button
            type="button"
            className="clear-filters-button"
            onClick={clearFilters}
          >
            Clear
          </button>

        </div>


        {/* PRODUCT COUNT */}

        <div className="shop-results">

          <p>
            {filteredProducts.length} Products Found
          </p>

        </div>


        {/* =========================
            PRODUCTS
        ========================= */}

        {filteredProducts.length > 0 ? (

          <div className="shop-products">

            {filteredProducts.map((product) => (

              <ProductCard
                key={product.id}
                product={product}
              />

            ))}

          </div>

        ) : (

          <div className="no-products">

            <h2>
              No Products Found
            </h2>

            <p>
              Try changing your search or filters.
            </p>

            <button
              type="button"
              onClick={clearFilters}
            >
              Clear Filters
            </button>

          </div>

        )}

      </div>

    </main>
  );
}

export default Shop;