import { Link, useNavigate } from "react-router-dom";

import {
  FaCheckCircle,
  FaShoppingBag,
  FaHome,
} from "react-icons/fa";

import { useEffect } from "react";

import "./OrderSuccess.css";


function OrderSuccess() {
  const navigate = useNavigate();


  useEffect(() => {
    const latestOrder = localStorage.getItem("latestOrder");

    if (!latestOrder) {
      navigate("/");
    }
  }, [navigate]);


  return (
    <main className="order-success-page">

      <section className="order-success-card">

        <div className="success-icon">
          <FaCheckCircle />
        </div>


        <h1>
          Order Placed Successfully!
        </h1>

        <p className="success-message">
          Thank you for shopping with ShopEase.
          Your order has been received and is being processed.
        </p>


        <div className="success-divider"></div>


        <div className="success-info">

          <p>
            You can track and view your order anytime from
            your profile.
          </p>

        </div>


        <div className="success-actions">

          <Link
            to="/profile"
            className="success-primary-button"
          >
            <FaShoppingBag />

            View My Orders
          </Link>


          <Link
            to="/shop"
            className="success-secondary-button"
          >
            <FaHome />

            Continue Shopping
          </Link>

        </div>

      </section>

    </main>
  );
}

export default OrderSuccess;