import { Link } from "react-router-dom";
import { FaHeart, FaShoppingBag } from "react-icons/fa";

import { useWishlist } from "../context/WishlistContext";

import ProductCard from "../components/ProductCard";

import "./Wishlist.css";

function Wishlist() {
  const {
    wishlistItems,
  } = useWishlist();

  // Empty wishlist
  if (wishlistItems.length === 0) {
    return (
      <main className="wishlist-page">

        <section className="empty-wishlist">

          <div className="empty-wishlist-icon">
            <FaHeart />
          </div>

          <h1>
            Your Wishlist is Empty
          </h1>

          <p>
            Save your favorite products here
            and come back to them later.
          </p>

          <Link
            to="/shop"
            className="wishlist-shop-button"
          >
            <FaShoppingBag />
            Start Shopping
          </Link>

        </section>

      </main>
    );
  }

  return (
    <main className="wishlist-page">

      {/* Header */}
      <section className="wishlist-header">

        <div className="wishlist-container">

          <span>
            Your Favorites
          </span>

          <h1>
            My Wishlist
          </h1>

          <p>
            Products you've saved for later.
          </p>

        </div>

      </section>


      {/* Wishlist Products */}
      <section className="wishlist-content">

        <div className="wishlist-container">

          <div className="wishlist-top">

            <h2>
              Saved Products
            </h2>

            <span>
              {wishlistItems.length}{" "}
              {wishlistItems.length === 1
                ? "Product"
                : "Products"}
            </span>

          </div>


          <div className="wishlist-grid">

            {wishlistItems.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

          </div>

        </div>

      </section>

    </main>
  );
}

export default Wishlist;