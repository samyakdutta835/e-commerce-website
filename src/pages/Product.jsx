import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FaHeart,
  FaShoppingCart,
  FaStar,
  FaMinus,
  FaPlus,
  FaArrowLeft,
} from "react-icons/fa";

import products from "../data/products";

import "./Product.css";

function Product() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const [quantity, setQuantity] = useState(1);

  // Product not found
  if (!product) {
    return (
      <main className="product-not-found">

        <div>
          <h1>Product Not Found</h1>

          <p>
            Sorry, we couldn't find the product you're looking for.
          </p>

          <Link to="/shop">
            Back to Shop
          </Link>
        </div>

      </main>
    );
  }

  const discount = Math.round(
    ((product.oldPrice - product.price) /
      product.oldPrice) *
      100
  );

  const increaseQuantity = () => {
    setQuantity(quantity + 1);
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <main className="product-page">

      {/* Back Button */}
      <div className="product-container">

        <Link
          to="/shop"
          className="product-back-button"
        >
          <FaArrowLeft />
          Back to Shop
        </Link>

      </div>


      {/* Product Details */}
      <section className="product-details-section">

        <div className="product-container">

          <div className="product-details">

            {/* =========================
                PRODUCT IMAGE
            ========================= */}

            <div className="product-details-image">

              {product.badge && (
                <span className="product-details-badge">
                  {product.badge}
                </span>
              )}

              <img
                src={product.image}
                alt={product.name}
              />

            </div>


            {/* =========================
                PRODUCT INFORMATION
            ========================= */}

            <div className="product-details-info">

              <span className="product-details-category">
                {product.category}
              </span>

              <h1>
                {product.name}
              </h1>


              {/* Rating */}
              <div className="product-details-rating">

                <div className="details-stars">

                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />

                </div>

                <span>
                  {product.rating}
                </span>

                <span className="details-reviews">
                  ({product.reviews} Reviews)
                </span>

              </div>


              {/* Price */}
              <div className="product-details-price">

                <span className="details-current-price">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>

                <span className="details-old-price">
                  ₹{product.oldPrice.toLocaleString("en-IN")}
                </span>

                <span className="details-discount">
                  {discount}% OFF
                </span>

              </div>


              {/* Description */}
              <p className="product-description">
                Experience premium quality with the{" "}
                {product.name}. Designed for comfort,
                reliability, and everyday use, this product
                is a great addition to your collection.
              </p>


              {/* Divider */}
              <div className="product-divider"></div>


              {/* Quantity */}
              <div className="quantity-section">

                <span>
                  Quantity:
                </span>

                <div className="quantity-control">

                  <button
                    type="button"
                    onClick={decreaseQuantity}
                    aria-label="Decrease quantity"
                  >
                    <FaMinus />
                  </button>

                  <span>
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={increaseQuantity}
                    aria-label="Increase quantity"
                  >
                    <FaPlus />
                  </button>

                </div>

              </div>


              {/* Buttons */}
              <div className="product-actions">

                <button
                  type="button"
                  className="product-add-cart"
                >
                  <FaShoppingCart />
                  Add to Cart
                </button>

                <button
                  type="button"
                  className="product-wishlist-button"
                >
                  <FaHeart />
                </button>

              </div>


              {/* Buy Now */}
              <button
                type="button"
                className="buy-now-button"
              >
                Buy Now
              </button>


              {/* Product Information */}
              <div className="product-extra-info">

                <div>
                  <strong>Category:</strong>
                  <span>{product.category}</span>
                </div>

                <div>
                  <strong>Availability:</strong>
                  <span className="in-stock">
                    In Stock
                  </span>
                </div>

                <div>
                  <strong>Delivery:</strong>
                  <span>
                    Fast & Secure Delivery
                  </span>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}

export default Product;