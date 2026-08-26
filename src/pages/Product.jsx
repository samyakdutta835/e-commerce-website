import { useState } from "react";

import {
  Link,
  useParams,
} from "react-router-dom";

import {
  FaHeart,
  FaShoppingCart,
  FaStar,
  FaMinus,
  FaPlus,
  FaArrowLeft,
} from "react-icons/fa";

import toast from "react-hot-toast";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

import products from "../data/products";

import "./Product.css";


function Product() {
  const { id } = useParams();

  const { addToCart } = useCart();

  const {
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
  } = useWishlist();

  const [quantity, setQuantity] = useState(1);


  // =========================
  // FIND PRODUCT
  // =========================

  const product = products.find(
    (item) => item.id === Number(id)
  );


  // =========================
  // PRODUCT NOT FOUND
  // =========================

  if (!product) {
    return (
      <main className="product-not-found">

        <div>

          <h1>
            Product Not Found
          </h1>

          <p>
            Sorry, we couldn't find the product
            you're looking for.
          </p>

          <Link to="/shop">
            Back to Shop
          </Link>

        </div>

      </main>
    );
  }


  // =========================
  // DISCOUNT
  // =========================

  const discount =
    product.oldPrice
      ? Math.round(
          (
            (product.oldPrice - product.price) /
            product.oldPrice
          ) * 100
        )
      : 0;


  // =========================
  // QUANTITY
  // =========================

  const increaseQuantity = () => {
    setQuantity((currentQuantity) =>
      currentQuantity + 1
    );
  };


  const decreaseQuantity = () => {
    setQuantity((currentQuantity) =>
      currentQuantity > 1
        ? currentQuantity - 1
        : 1
    );
  };


  // =========================
  // ADD TO CART
  // =========================

  const handleAddToCart = () => {
    addToCart(product, quantity);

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


  return (
    <main className="product-page">

      <div className="product-container">

        {/* BACK BUTTON */}

        <Link
          to="/shop"
          className="product-back-button"
        >
          <FaArrowLeft />
          Back to Shop
        </Link>

      </div>


      {/* PRODUCT DETAILS */}

      <section className="product-details-section">

        <div className="product-container">

          <div className="product-details">


            {/* PRODUCT IMAGE */}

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


            {/* PRODUCT INFORMATION */}

            <div className="product-details-info">

              <span className="product-details-category">
                {product.category}
              </span>


              <h1>
                {product.name}
              </h1>


              {/* RATING */}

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


              {/* PRICE */}

              <div className="product-details-price">

                <span className="details-current-price">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>


                {product.oldPrice && (

                  <span className="details-old-price">

                    ₹
                    {product.oldPrice.toLocaleString(
                      "en-IN"
                    )}

                  </span>

                )}


                {product.oldPrice && (

                  <span className="details-discount">

                    {discount}% OFF

                  </span>

                )}

              </div>


              {/* DESCRIPTION */}

              <p className="product-description">

                Experience premium quality with the{" "}

                {product.name}.

                Designed for comfort, reliability,
                and everyday use, this product is a
                great addition to your collection.

              </p>


              <div className="product-divider"></div>


              {/* QUANTITY */}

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


              {/* ACTION BUTTONS */}

              <div className="product-actions">

                <button
                  type="button"
                  className="product-add-cart"
                  onClick={handleAddToCart}
                >

                  <FaShoppingCart />

                  Add to Cart

                </button>


                <button
                  type="button"
                  className={
                    isInWishlist(product.id)
                      ? "product-wishlist-button active"
                      : "product-wishlist-button"
                  }
                  onClick={handleWishlist}
                  aria-label="Wishlist"
                >

                  <FaHeart />

                </button>

              </div>


              {/* BUY NOW */}

              <button
                type="button"
                className="buy-now-button"
                onClick={() => {
                  addToCart(product, quantity);

                  toast.success(
                    "Product added to cart!"
                  );
                }}
              >

                Buy Now

              </button>


              {/* EXTRA INFO */}

              <div className="product-extra-info">

                <div>

                  <strong>
                    Category:
                  </strong>

                  <span>
                    {product.category}
                  </span>

                </div>


                <div>

                  <strong>
                    Availability:
                  </strong>

                  <span className="in-stock">
                    In Stock
                  </span>

                </div>


                <div>

                  <strong>
                    Delivery:
                  </strong>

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