import { Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaShoppingBag,
} from "react-icons/fa";

import { useCart } from "../context/CartContext";

import CartItem from "../components/CartItem";

import "./Cart.css";

function Cart() {
  const {
    cartItems,
    cartTotal,
  } = useCart();

  // Empty cart
  if (cartItems.length === 0) {
    return (
      <main className="cart-page">

        <section className="empty-cart">

          <div className="empty-cart-icon">
            <FaShoppingBag />
          </div>

          <h1>
            Your Cart is Empty
          </h1>

          <p>
            Looks like you haven't added
            anything to your cart yet.
          </p>

          <Link
            to="/shop"
            className="continue-shopping-button"
          >
            Start Shopping
          </Link>

        </section>

      </main>
    );
  }

  return (
    <main className="cart-page">

      {/* =========================
          HEADER
      ========================= */}

      <section className="cart-header">

        <div className="cart-container">

          <span>
            Your Shopping Cart
          </span>

          <h1>
            Shopping Cart
          </h1>

          <p>
            Review your items before checkout.
          </p>

        </div>

      </section>


      {/* =========================
          CART CONTENT
      ========================= */}

      <section className="cart-content-section">

        <div className="cart-container">

          {/* Back to Shop */}
          <Link
            to="/shop"
            className="cart-back-link"
          >
            <FaArrowLeft />
            Continue Shopping
          </Link>


          <div className="cart-layout">

            {/* =========================
                CART ITEMS
            ========================= */}

            <div className="cart-items-section">

              <div className="cart-items-heading">

                <h2>
                  Cart Items
                </h2>

                <span>
                  {cartItems.length}{" "}
                  {cartItems.length === 1
                    ? "Product"
                    : "Products"}
                </span>

              </div>


              <div className="cart-items-list">

                {cartItems.map((item) => (
                  <CartItem
                    key={item.id}
                    item={item}
                  />
                ))}

              </div>

            </div>


            {/* =========================
                SUMMARY
            ========================= */}

            <aside className="cart-summary">

              <h2>
                Order Summary
              </h2>

              <div className="summary-row">

                <span>
                  Subtotal
                </span>

                <strong>
                  ₹{cartTotal.toLocaleString("en-IN")}
                </strong>

              </div>


              <div className="summary-row">

                <span>
                  Shipping
                </span>

                <strong className="free-shipping">
                  FREE
                </strong>

              </div>


              <div className="summary-divider"></div>


              <div className="summary-total">

                <span>
                  Total
                </span>

                <strong>
                  ₹{cartTotal.toLocaleString("en-IN")}
                </strong>

              </div>


              <Link
                to="/checkout"
                className="checkout-button"
              >
                Proceed to Checkout
              </Link>

            </aside>

          </div>

        </div>

      </section>

    </main>
  );
}

export default Cart;