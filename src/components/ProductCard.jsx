import { Link } from "react-router-dom";
import { FaHeart, FaShoppingCart, FaStar } from "react-icons/fa";

import "./ProductCard.css";

function ProductCard({ product }) {
  return (
    <div className="product-card">

      {/* Product Image */}
      <div className="product-image-container">

        {product.badge && (
          <span className="product-badge">
            {product.badge}
          </span>
        )}

        <button
          className="product-wishlist"
          type="button"
          aria-label="Add to wishlist"
        >
          <FaHeart />
        </button>

        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="product-image"
          />
        </Link>

      </div>

      {/* Product Information */}
      <div className="product-info">

        <span className="product-category">
          {product.category}
        </span>

        <Link
          to={`/product/${product.id}`}
          className="product-name"
        >
          {product.name}
        </Link>

        {/* Rating */}
        <div className="product-rating">

          <div className="stars">
            <FaStar />
            <span>{product.rating}</span>
          </div>

          <span className="review-count">
            ({product.reviews})
          </span>

        </div>

        {/* Price */}
        <div className="product-price">

          <span className="current-price">
            ₹{product.price.toLocaleString("en-IN")}
          </span>

          <span className="old-price">
            ₹{product.oldPrice.toLocaleString("en-IN")}
          </span>

        </div>

        {/* Add To Cart */}
        <button
          className="add-to-cart-button"
          type="button"
        >
          <FaShoppingCart />
          Add to Cart
        </button>

      </div>

    </div>
  );
}

export default ProductCard;