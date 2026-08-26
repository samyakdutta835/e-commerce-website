import { Link } from "react-router-dom";

import {
  FaHeart,
  FaShoppingCart,
  FaStar,
} from "react-icons/fa";

import toast from "react-hot-toast";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

import "./ProductCard.css";


function ProductCard({ product }) {
  const { addToCart } = useCart();

  const {
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
  } = useWishlist();


  // =========================
  // ADD TO CART
  // =========================

  const handleAddToCart = () => {
    addToCart(product);

    toast.success(
      `${product.name} added to cart!`
    );
  };


  // =========================
  // WISHLIST
  // =========================

  const handleWishlist = () => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);

      toast.success(
        `${product.name} removed from wishlist`
      );
    } else {
      addToWishlist(product);

      toast.success(
        `${product.name} added to wishlist!`
      );
    }
  };


  // =========================
  // DISCOUNT
  // =========================

  const discount = Math.round(
    (
      (product.oldPrice - product.price) /
      product.oldPrice
    ) * 100
  );


  return (
    <div className="product-card">

      {/* PRODUCT IMAGE */}

      <Link
        to={`/product/${product.id}`}
        className="product-image-container"
      >

        {product.badge && (
          <span className="product-badge">
            {product.badge}
          </span>
        )}

        <img
          src={product.image}
          alt={product.name}
          className="product-image"
        />

      </Link>


      {/* WISHLIST BUTTON */}

      <button
        type="button"
        className={
          isInWishlist(product.id)
            ? "wishlist-button active"
            : "wishlist-button"
        }
        onClick={handleWishlist}
        aria-label="Wishlist"
      >
        <FaHeart />
      </button>


      {/* PRODUCT CONTENT */}

      <div className="product-content">

        <span className="product-category">
          {product.category}
        </span>


        <Link
          to={`/product/${product.id}`}
          className="product-name"
        >
          {product.name}
        </Link>


        {/* RATING */}

        <div className="product-rating">

          <FaStar />

          <span>
            {product.rating}
          </span>

          <span className="product-reviews">
            ({product.reviews})
          </span>

        </div>


        {/* PRICE */}

        <div className="product-price">

          <span className="current-price">
            ₹{product.price.toLocaleString("en-IN")}
          </span>

          {product.oldPrice && (
            <span className="old-price">
              ₹{product.oldPrice.toLocaleString("en-IN")}
            </span>
          )}

        </div>


        {/* DISCOUNT */}

        {product.oldPrice && (
          <span className="product-discount">
            {discount}% OFF
          </span>
        )}


        {/* ADD TO CART */}

        <button
          type="button"
          className="add-cart-button"
          onClick={handleAddToCart}
        >

          <FaShoppingCart />

          Add to Cart

        </button>

      </div>

    </div>
  );
}

export default ProductCard;