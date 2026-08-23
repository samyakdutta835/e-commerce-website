import { Link, useNavigate } from "react-router-dom";

import { useOrders } from "../context/OrderContext";

import {
  FaUser,
  FaEnvelope,
  FaShoppingBag,
  FaSignOutAlt,
  FaArrowLeft,
} from "react-icons/fa";

import { useAuth } from "../context/AuthContext";

import "./Profile.css";


function Profile() {
  const { user, logout } = useAuth();

  const { orders } = useOrders();

  const navigate = useNavigate();

  // =========================
  // PROTECT PROFILE PAGE
  // =========================

  if (!user) {
    return (
      <main className="profile-not-logged-in">

        <div className="profile-login-message">

          <FaUser />

          <h1>
            Please Login
          </h1>

          <p>
            You need to login to view your profile.
          </p>

          <Link
            to="/login"
            className="profile-login-button"
          >
            Go to Login
          </Link>

        </div>

      </main>
    );
  }

  const userOrders = orders.filter(
  (order) => order.userId === user.email
);


  // =========================
  // LOGOUT
  // =========================

  const handleLogout = () => {
    logout();

    navigate("/");
  };


  // =========================
  // GET USER INITIAL
  // =========================

  const userInitial =
    user.name?.charAt(0).toUpperCase() || "U";


  return (
    <main className="profile-page">

      <div className="profile-container">


        {/* Back Button */}

        <Link
          to="/"
          className="profile-back-button"
        >
          <FaArrowLeft />
          Back to Home
        </Link>


        {/* Profile Header */}

        <section className="profile-header">

          <div className="profile-avatar">
            {userInitial}
          </div>

          <div className="profile-user-info">

            <h1>
              {user.name}
            </h1>

            <p>
              Welcome back to ShopEase!
            </p>

          </div>

        </section>


        {/* Profile Information */}

        <section className="profile-section">

          <h2>
            Account Information
          </h2>

          <div className="profile-info-grid">


            {/* Name */}

            <div className="profile-info-card">

              <div className="profile-info-icon">
                <FaUser />
              </div>

              <div>

                <span>
                  Full Name
                </span>

                <strong>
                  {user.name}
                </strong>

              </div>

            </div>


            {/* Email */}

            <div className="profile-info-card">

              <div className="profile-info-icon">
                <FaEnvelope />
              </div>

              <div>

                <span>
                  Email Address
                </span>

                <strong>
                  {user.email}
                </strong>

              </div>

            </div>

          </div>

        </section>


        {/* Orders */}

        <section className="profile-section">

          <div className="profile-section-heading">

            <div>

              <h2>
                My Orders
              </h2>

              <p>
                View your previous purchases here.
              </p>

            </div>

            <FaShoppingBag />

          </div>


          {userOrders.length === 0 ? (

  <div className="empty-orders">

    <FaShoppingBag />

    <h3>
      No Orders Yet
    </h3>

    <p>
      Your completed orders will appear here.
    </p>

    <Link
      to="/shop"
      className="profile-shop-button"
    >
      Start Shopping
    </Link>

  </div>

) : (

  <div className="orders-list">

    {userOrders.map((order) => (

      <div
        className="order-card"
        key={order.id}
      >

        {/* ORDER HEADER */}

        <div className="order-header">

          <div>

            <span className="order-label">
              Order ID
            </span>

            <strong>
              #{order.id}
            </strong>

          </div>


          <div>

            <span className="order-label">
              Order Date
            </span>

            <strong>
              {order.orderDate}
            </strong>

          </div>


          <span className="order-status">
            {order.status}
          </span>

        </div>


        {/* PRODUCTS */}

        <div className="order-items">

          {order.items.map((item) => (

            <div
              className="order-item"
              key={item.id}
            >

              <img
                src={item.image}
                alt={item.name}
              />

              <div>

                <h4>
                  {item.name}
                </h4>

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


        {/* ORDER FOOTER */}

        <div className="order-footer">

          <span>
            Payment:{" "}

            <strong>
              {order.paymentMethod.toUpperCase()}
            </strong>
          </span>


          <span className="order-total">

            Total:{" "}

            <strong>
              ₹{order.total.toLocaleString("en-IN")}
            </strong>

          </span>

        </div>

      </div>

    ))}

  </div>

)}
        </section>


        {/* Logout */}

        <section className="profile-logout-section">

          <button
            type="button"
            className="profile-logout-button"
            onClick={handleLogout}
          >

            <FaSignOutAlt />

            Logout

          </button>

        </section>

      </div>

    </main>
  );
}

export default Profile;