import { Link } from "react-router-dom";
import {
  FaShoppingCart,
  FaTrash,
  FaMinus,
  FaPlus,
  FaArrowLeft,
} from "react-icons/fa";

import toast from "react-hot-toast";

import { useCart } from "../context/CartContext";

import "./Cart.css";


function Cart() {
  const {
    cartItems,
    cartTotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useCart();


  // =========================
  // REMOVE ITEM
  // =========================

  const handleRemoveFromCart = (item) => {
    removeFromCart(item.id);

    toast.success(
      `${item.name} removed from cart`
    );
  };


  // =========================
  // CLEAR CART
  // =========================

  const handleClearCart = () => {
    if (cartItems.length === 0) {
      toast.error("Your cart is already empty.");
      return;
    }

    clearCart();

    toast.success("Cart cleared successfully!");
  };


  // =========================
  // EMPTY CART
  // =========================

  if (cartItems.length === 0) {
    return (
      <main className="cart-page">

        <div className="cart-container">

          <div className="empty-cart">

            <FaShoppingCart className="empty-cart-icon" />

            <h1>
              Your Cart is Empty
            </h1>

            <p>
              Looks like you haven't added anything
              to your cart yet.
            </p>

            <Link
              to="/shop"
              className="continue-shopping-button"
            >
              <FaArrowLeft />
              Continue Shopping
            </Link>

          </div>

        </div>

      </main>
    );
  }


  return (
    <main className="cart-page">

      <div className="cart-container">

        {/* HEADER */}

        <div className="cart-header">

          <div>

            <h1>
              Shopping Cart
            </h1>

            <p>
              {cartItems.length} product
              {cartItems.length !== 1 && "s"} in
              your cart
            </p>

          </div>


          <button
            type="button"
            className="clear-cart-button"
            onClick={handleClearCart}
          >
            <FaTrash />
            Clear Cart
          </button>

        </div>


        {/* CART CONTENT */}

        <div className="cart-content">


          {/* CART ITEMS */}

          <div className="cart-items">

            {cartItems.map((item) => (

              <div
                className="cart-item"
                key={item.id}
              >

                {/* IMAGE */}

                <div className="cart-item-image">

                  <img
                    src={item.image}
                    alt={item.name}
                  />

                </div>


                {/* INFORMATION */}

                <div className="cart-item-info">

                  <span className="cart-item-category">
                    {item.category}
                  </span>

                  <Link
                    to={`/product/${item.id}`}
                    className="cart-item-name"
                  >
                    {item.name}
                  </Link>

                  <span className="cart-item-price">
                    ₹
                    {item.price.toLocaleString(
                      "en-IN"
                    )}
                  </span>

                </div>


                {/* QUANTITY */}

                <div className="cart-quantity">

                  <button
                    type="button"
                    onClick={() =>
                      decreaseQuantity(item.id)
                    }
                    aria-label="Decrease quantity"
                  >
                    <FaMinus />
                  </button>


                  <span>
                    {item.quantity}
                  </span>


                  <button
                    type="button"
                    onClick={() =>
                      increaseQuantity(item.id)
                    }
                    aria-label="Increase quantity"
                  >
                    <FaPlus />
                  </button>

                </div>


                {/* TOTAL */}

                <div className="cart-item-total">

                  ₹
                  {(
                    item.price *
                    item.quantity
                  ).toLocaleString("en-IN")}

                </div>


                {/* REMOVE */}

                <button
                  type="button"
                  className="remove-cart-item"
                  onClick={() =>
                    handleRemoveFromCart(item)
                  }
                  aria-label="Remove item"
                >
                  <FaTrash />
                </button>

              </div>

            ))}

          </div>


          {/* ORDER SUMMARY */}

          <aside className="cart-summary">

            <h2>
              Order Summary
            </h2>


            <div className="summary-row">

              <span>
                Subtotal
              </span>

              <span>
                ₹
                {cartTotal.toLocaleString(
                  "en-IN"
                )}
              </span>

            </div>


            <div className="summary-row">

              <span>
                Shipping
              </span>

              <span>
                Free
              </span>

            </div>


            <div className="summary-divider"></div>


            <div className="summary-total">

              <span>
                Total
              </span>

              <span>
                ₹
                {cartTotal.toLocaleString(
                  "en-IN"
                )}
              </span>

            </div>


            <Link
              to="/checkout"
              className="checkout-button"
            >
              Proceed to Checkout
            </Link>


            <Link
              to="/shop"
              className="cart-continue-shopping"
            >
              <FaArrowLeft />

              Continue Shopping

            </Link>

          </aside>

        </div>

      </div>

    </main>
  );
}

export default Cart;