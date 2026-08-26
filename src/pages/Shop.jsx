import { useState } from "react";

import { useSearchParams } from "react-router-dom";

import ProductCard from "../components/ProductCard";

import products from "../data/products";

import "./Shop.css";


function Shop() {
  const [searchParams] = useSearchParams();

  const searchQuery =
    searchParams.get("search")?.toLowerCase() || "";

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const [sortOption, setSortOption] =
    useState("default");


  // =========================
  // GET UNIQUE CATEGORIES
  // =========================

  const categories = [
    "All",
    ...new Set(
      products.map(
        (product) => product.category
      )
    ),
  ];


  // =========================
  // FILTER PRODUCTS
  // =========================

  const filteredProducts = products.filter(
    (product) => {

      const matchesSearch =
        product.name
          .toLowerCase()
          .includes(searchQuery) ||

        product.category
          .toLowerCase()
          .includes(searchQuery);


      const matchesCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory;


      return (
        matchesSearch &&
        matchesCategory
      );
    }
  );


  // =========================
  // SORT PRODUCTS
  // =========================

  const sortedProducts = [...filteredProducts];

  if (sortOption === "low-to-high") {
    sortedProducts.sort(
      (a, b) => a.price - b.price
    );
  }

  if (sortOption === "high-to-low") {
    sortedProducts.sort(
      (a, b) => b.price - a.price
    );
  }

  if (sortOption === "rating") {
    sortedProducts.sort(
      (a, b) => b.rating - a.rating
    );
  }


  return (
    <main className="shop-page">

      {/* =========================
          SHOP HEADER
      ========================= */}

      <section className="shop-header">

        <div className="shop-container">

          <span className="shop-subtitle">
            Explore Our Collection
          </span>

          <h1>
            Shop Products
          </h1>

          <p>
            Discover quality products at great prices.
          </p>

        </div>

      </section>


      {/* =========================
          SHOP CONTENT
      ========================= */}

      <section className="shop-content">

        <div className="shop-container">


          {/* TOP */}

          <div className="shop-top">

            <div>

              <h2>
                {searchQuery
                  ? `Search Results for "${
                      searchParams.get("search")
                    }"`
                  : "All Products"}
              </h2>

              <span className="product-count">
                {sortedProducts.length} Products
              </span>

            </div>


            {/* SORT */}

            <div className="sort-container">

              <label htmlFor="product-sort">
                Sort by:
              </label>

              <select
                id="product-sort"
                value={sortOption}
                onChange={(event) =>
                  setSortOption(event.target.value)
                }
              >

                <option value="default">
                  Default
                </option>

                <option value="low-to-high">
                  Price: Low to High
                </option>

                <option value="high-to-low">
                  Price: High to Low
                </option>

                <option value="rating">
                  Highest Rated
                </option>

              </select>

            </div>

          </div>


          {/* CATEGORY FILTER */}

          <div className="category-filter">

            {categories.map((category) => (

              <button
                key={category}
                type="button"
                className={
                  selectedCategory === category
                    ? "category-filter-button active"
                    : "category-filter-button"
                }
                onClick={() =>
                  setSelectedCategory(category)
                }
              >
                {category}
              </button>

            ))}

          </div>


          {/* PRODUCTS */}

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

              <h2>
                No Products Found
              </h2>

              <p>
                Try searching for something else.
              </p>

            </div>

          )}

        </div>

      </section>

    </main>
  );
}

export default Shop;