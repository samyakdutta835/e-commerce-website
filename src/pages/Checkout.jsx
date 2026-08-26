import { useState } from "react";

import {
  useNavigate,
  Link,
} from "react-router-dom";

import {
  FaArrowLeft,
  FaCreditCard,
  FaMoneyBillWave,
  FaTruck,
  FaLock,
} from "react-icons/fa";

import toast from "react-hot-toast";

import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useOrders } from "../context/OrderContext";

import "./Checkout.css";


function Checkout() {
  const navigate = useNavigate();

  const {
    cartItems,
    cartTotal,
    clearCart,
  } = useCart();

  const { user } = useAuth();

  const { addOrder } = useOrders();


  // =========================
  // SHIPPING FORM
  // =========================

  const [shippingInfo, setShippingInfo] =
    useState({
      fullName: user?.name || "",
      email: user?.email || "",
      phone: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
    });


  // =========================
  // PAYMENT
  // =========================

  const [paymentMethod, setPaymentMethod] =
    useState("cod");


  // =========================
  // SHIPPING COST
  // =========================

  const shipping =
    cartTotal >= 999 ? 0 : 99;

  const total =
    cartTotal + shipping;


  // =========================
  // HANDLE INPUT
  // =========================

  const handleChange = (event) => {
    const {
      name,
      value,
    } = event.target;

    setShippingInfo(
      (currentInfo) => ({
        ...currentInfo,
        [name]: value,
      })
    );
  };


  // =========================
  // PLACE ORDER
  // =========================

  const handlePlaceOrder = (event) => {
    event.preventDefault();


    if (cartItems.length === 0) {
      toast.error(
        "Your cart is empty."
      );

      navigate("/shop");

      return;
    }


    if (!user) {
      toast.error(
        "Please login before placing an order."
      );

      navigate("/login");

      return;
    }


    if (
      !shippingInfo.fullName ||
      !shippingInfo.email ||
      !shippingInfo.phone ||
      !shippingInfo.address ||
      !shippingInfo.city ||
      !shippingInfo.state ||
      !shippingInfo.pincode
    ) {
      toast.error(
        "Please complete all shipping details."
      );

      return;
    }


    const newOrder = {
      userId: user.email,

      customer: {
        name: shippingInfo.fullName,
        email: shippingInfo.email,
        phone: shippingInfo.phone,
      },

      address: {
        address: shippingInfo.address,
        city: shippingInfo.city,
        state: shippingInfo.state,
        pincode: shippingInfo.pincode,
      },

      items: cartItems,

      paymentMethod,

      subtotal: cartTotal,

      shipping,

      total,
    };


    addOrder(newOrder);

    clearCart();

    toast.success(
      "Order placed successfully!"
    );

    navigate("/order-success");
  };


  // =========================
  // EMPTY CART
  // =========================

  if (cartItems.length === 0) {
    return (
      <main className="checkout-page">

        <div className="checkout-empty">

          <h1>
            Your Cart is Empty
          </h1>

          <p>
            Add products before checking out.
          </p>

          <Link
            to="/shop"
            className="checkout-back-shop"
          >
            <FaArrowLeft />
            Back to Shop
          </Link>

        </div>

      </main>
    );
  }


  return (
    <main className="checkout-page">

      <div className="checkout-container">


        {/* BACK */}

        <Link
          to="/cart"
          className="checkout-back"
        >
          <FaArrowLeft />
          Back to Cart
        </Link>


        <h1>
          Checkout
        </h1>


        <div className="checkout-content">


          {/* =========================
              CHECKOUT FORM
          ========================= */}

          <form
            className="checkout-form"
            onSubmit={handlePlaceOrder}
          >


            {/* SHIPPING */}

            <section className="checkout-section">

              <h2>
                <FaTruck />
                Shipping Information
              </h2>


              <div className="checkout-form-grid">


                <div className="checkout-input-group">

                  <label>
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="fullName"
                    value={
                      shippingInfo.fullName
                    }
                    onChange={handleChange}
                    placeholder="Enter your name"
                  />

                </div>


                <div className="checkout-input-group">

                  <label>
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={
                      shippingInfo.email
                    }
                    onChange={handleChange}
                    placeholder="Enter your email"
                  />

                </div>


                <div className="checkout-input-group">

                  <label>
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={
                      shippingInfo.phone
                    }
                    onChange={handleChange}
                    placeholder="Enter phone number"
                  />

                </div>


                <div className="checkout-input-group checkout-full-width">

                  <label>
                    Address
                  </label>

                  <textarea
                    name="address"
                    value={
                      shippingInfo.address
                    }
                    onChange={handleChange}
                    placeholder="Enter your address"
                    rows="3"
                  />

                </div>


                <div className="checkout-input-group">

                  <label>
                    City
                  </label>

                  <input
                    type="text"
                    name="city"
                    value={
                      shippingInfo.city
                    }
                    onChange={handleChange}
                    placeholder="Enter city"
                  />

                </div>


                <div className="checkout-input-group">

                  <label>
                    State
                  </label>

                  <input
                    type="text"
                    name="state"
                    value={
                      shippingInfo.state
                    }
                    onChange={handleChange}
                    placeholder="Enter state"
                  />

                </div>


                <div className="checkout-input-group">

                  <label>
                    Pincode
                  </label>

                  <input
                    type="text"
                    name="pincode"
                    value={
                      shippingInfo.pincode
                    }
                    onChange={handleChange}
                    placeholder="Enter pincode"
                  />

                </div>

              </div>

            </section>


            {/* PAYMENT */}

            <section className="checkout-section">

              <h2>
                <FaCreditCard />
                Payment Method
              </h2>


              <div className="payment-methods">


                <label
                  className={
                    paymentMethod === "cod"
                      ? "payment-option active"
                      : "payment-option"
                  }
                >

                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={
                      paymentMethod === "cod"
                    }
                    onChange={() =>
                      setPaymentMethod("cod")
                    }
                  />

                  <FaMoneyBillWave />

                  <span>
                    Cash on Delivery
                  </span>

                </label>


                <label
                  className={
                    paymentMethod === "card"
                      ? "payment-option active"
                      : "payment-option"
                  }
                >

                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={
                      paymentMethod === "card"
                    }
                    onChange={() =>
                      setPaymentMethod("card")
                    }
                  />

                  <FaCreditCard />

                  <span>
                    Credit / Debit Card
                  </span>

                </label>

              </div>

            </section>


            {/* MOBILE ORDER BUTTON */}

            <button
              type="submit"
              className="mobile-place-order-button"
            >

              <FaLock />

              Place Order • ₹
              {total.toLocaleString("en-IN")}

            </button>

          </form>


          {/* =========================
              ORDER SUMMARY
          ========================= */}

          <aside className="checkout-summary">

            <h2>
              Order Summary
            </h2>


            <div className="checkout-products">

              {cartItems.map((item) => (

                <div
                  className="checkout-product"
                  key={item.id}
                >

                  <img
                    src={item.image}
                    alt={item.name}
                  />


                  <div className="checkout-product-info">

                    <h3>
                      {item.name}
                    </h3>

                    <p>
                      Quantity: {item.quantity}
                    </p>

                  </div>


                  <strong>

                    ₹
                    {(
                      item.price *
                      item.quantity
                    ).toLocaleString("en-IN")}

                  </strong>

                </div>

              ))}

            </div>


            <div className="checkout-summary-divider"></div>


            <div className="checkout-summary-row">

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


            <div className="checkout-summary-row">

              <span>
                Shipping
              </span>

              <span>

                {shipping === 0
                  ? "Free"
                  : `₹${shipping}`}

              </span>

            </div>


            <div className="checkout-total">

              <span>
                Total
              </span>

              <strong>

                ₹
                {total.toLocaleString(
                  "en-IN"
                )}

              </strong>

            </div>


            {/* DESKTOP PLACE ORDER */}

            <button
              type="button"
              className="place-order-button"
              onClick={() => {
                document
                  .querySelector(".checkout-form")
                  .requestSubmit();
              }}
            >

              <FaLock />

              Place Secure Order

            </button>


            <p className="secure-checkout">

              <FaLock />

              Your information is secure and protected.

            </p>

          </aside>

        </div>

      </div>

    </main>
  );
}

export default Checkout;