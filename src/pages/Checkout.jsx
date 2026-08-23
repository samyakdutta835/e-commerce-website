import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useOrders } from "../context/OrderContext";
import { useAuth } from "../context/AuthContext";

import {
  FaArrowLeft,
  FaTruck,
  FaCreditCard,
  FaMoneyBillWave,
  FaCheckCircle,
  FaShoppingCart,
} from "react-icons/fa";

import { useCart } from "../context/CartContext";

import "./Checkout.css";


function Checkout() {
  const navigate = useNavigate();

  const { cartItems, cartTotal, clearCart, } = useCart();

  const { addOrder } = useOrders();

const { user } = useAuth();

  const [paymentMethod, setPaymentMethod] =
    useState("cod");

  const [shippingInfo, setShippingInfo] =
    useState({
      fullName: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
    });


  // =========================
  // HANDLE INPUT CHANGE
  // =========================

  const handleChange = (event) => {
    const { name, value } = event.target;

    setShippingInfo((previousInfo) => ({
      ...previousInfo,
      [name]: value,
    }));
  };


  // =========================
  // CALCULATIONS
  // =========================

  const subtotal = cartTotal;

  const shipping = subtotal > 0 ? 99 : 0;

  const total = subtotal + shipping;


  // =========================
  // PLACE ORDER
  // =========================

const handlePlaceOrder = (event) => {
  event.preventDefault();

  if (cartItems.length === 0) {
    alert("Your cart is empty.");

    navigate("/shop");

    return;
  }

  if (!user) {
    alert("Please login before placing an order.");

    navigate("/login");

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

    subtotal,

    shipping,

    total,
  };


  addOrder(newOrder);

  clearCart();

  alert(
    "Order placed successfully! Thank you for shopping with ShopEase."
  );

  navigate("/profile");
};


  // =========================
  // EMPTY CART
  // =========================

  if (cartItems.length === 0) {
    return (
      <main className="checkout-empty">

        <div>

          <FaShoppingCart />

          <h1>
            Your Cart is Empty
          </h1>

          <p>
            Add some products before proceeding to checkout.
          </p>

          <Link
            to="/shop"
            className="checkout-shop-button"
          >
            Continue Shopping
          </Link>


        </div>

      </main>
    );
  }


  return (
    <main className="checkout-page">

      <div className="checkout-container">

        {/* Back Button */}

        <Link
          to="/cart"
          className="checkout-back-button"
        >
          <FaArrowLeft />
          Back to Cart
        </Link>


        {/* Header */}

        <div className="checkout-header">

          <h1>
            Checkout
          </h1>

          <p>
            Complete your order securely.
          </p>

        </div>


        <form
          className="checkout-layout"
          onSubmit={handlePlaceOrder}
        >

          {/* LEFT SIDE */}

          <div className="checkout-form-section">


            {/* SHIPPING */}

            <section className="checkout-card">

              <div className="checkout-card-title">

                <FaTruck />

                <h2>
                  Shipping Information
                </h2>

              </div>


              <div className="checkout-input-grid">


                <div className="checkout-input-group">

                  <label>
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={shippingInfo.fullName}
                    onChange={handleChange}
                    required
                  />

                </div>


                <div className="checkout-input-group">

                  <label>
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={shippingInfo.email}
                    onChange={handleChange}
                    required
                  />

                </div>


                <div className="checkout-input-group">

                  <label>
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                    value={shippingInfo.phone}
                    onChange={handleChange}
                    required
                  />

                </div>


                <div className="checkout-input-group checkout-full-width">

                  <label>
                    Address
                  </label>

                  <input
                    type="text"
                    name="address"
                    placeholder="House number, street, area"
                    value={shippingInfo.address}
                    onChange={handleChange}
                    required
                  />

                </div>


                <div className="checkout-input-group">

                  <label>
                    City
                  </label>

                  <input
                    type="text"
                    name="city"
                    placeholder="Enter your city"
                    value={shippingInfo.city}
                    onChange={handleChange}
                    required
                  />

                </div>


                <div className="checkout-input-group">

                  <label>
                    State
                  </label>

                  <input
                    type="text"
                    name="state"
                    placeholder="Enter your state"
                    value={shippingInfo.state}
                    onChange={handleChange}
                    required
                  />

                </div>


                <div className="checkout-input-group">

                  <label>
                    PIN Code
                  </label>

                  <input
                    type="text"
                    name="pincode"
                    placeholder="Enter your PIN code"
                    value={shippingInfo.pincode}
                    onChange={handleChange}
                    required
                  />

                </div>

              </div>

            </section>


            {/* PAYMENT */}

            <section className="checkout-card">

              <div className="checkout-card-title">

                <FaCreditCard />

                <h2>
                  Payment Method
                </h2>

              </div>


              <div className="payment-options">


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
                    checked={paymentMethod === "cod"}
                    onChange={(event) =>
                      setPaymentMethod(event.target.value)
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
                    checked={paymentMethod === "card"}
                    onChange={(event) =>
                      setPaymentMethod(event.target.value)
                    }
                  />

                  <FaCreditCard />

                  <span>
                    Credit / Debit Card
                  </span>

                </label>


                <label
                  className={
                    paymentMethod === "upi"
                      ? "payment-option active"
                      : "payment-option"
                  }
                >

                  <input
                    type="radio"
                    name="payment"
                    value="upi"
                    checked={paymentMethod === "upi"}
                    onChange={(event) =>
                      setPaymentMethod(event.target.value)
                    }
                  />

                  <FaCheckCircle />

                  <span>
                    UPI Payment
                  </span>

                </label>

              </div>

            </section>

          </div>


          {/* RIGHT SIDE */}

          <aside className="checkout-summary">

            <h2>
              Order Summary
            </h2>


            <div className="checkout-items">

              {cartItems.map((item) => (

                <div
                  className="checkout-item"
                  key={item.id}
                >

                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <div className="checkout-item-info">

                    <h3>
                      {item.name}
                    </h3>

                    <p>
                      Quantity: {item.quantity}
                    </p>

                  </div>

                  <strong>
                    ₹
                    {(item.price * item.quantity)
                      .toLocaleString("en-IN")}
                  </strong>

                </div>

              ))}

            </div>


            <div className="checkout-price-row">

              <span>
                Subtotal
              </span>

              <strong>
                ₹{subtotal.toLocaleString("en-IN")}
              </strong>

            </div>


            <div className="checkout-price-row">

              <span>
                Delivery
              </span>

              <strong>
                ₹{shipping}
              </strong>

            </div>


            <div className="checkout-total">

              <span>
                Total
              </span>

              <strong>
                ₹{total.toLocaleString("en-IN")}
              </strong>

            </div>


            <button
              type="submit"
              className="place-order-button"
            >

              <FaCheckCircle />

              Place Order

            </button>

          </aside>

        </form>

      </div>

    </main>
  );
}

export default Checkout;