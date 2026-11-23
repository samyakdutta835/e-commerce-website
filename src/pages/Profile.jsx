import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  FaUser,
  FaEnvelope,
  FaSignOutAlt,
  FaShoppingBag,
  FaArrowLeft,
  FaBox,
} from "react-icons/fa";

import toast from "react-hot-toast";

import { useAuth } from "../context/AuthContext";
import { useOrders } from "../context/OrderContext";
import { formatCurrency } from "../utils/storage";

import "./Profile.css";


function Profile() {
  const navigate = useNavigate();

  const {
    user,
    logout,
  } = useAuth();

  const {
    getUserOrders,
  } = useOrders();


  // =========================
  // LOGOUT
  // =========================

  const handleLogout = () => {
    logout();

    toast.success(
      "Logged out successfully!"
    );

    navigate("/");
  };


  // =========================
  // NOT LOGGED IN
  // =========================

  if (!user) {
    return (
      <main className="profile-page">

        <div className="profile-container">

          <div className="profile-not-logged-in">

            <FaUser className="profile-login-icon" />

            <h1>
              Please Login
            </h1>

            <p>
              Login to view your profile and orders.
            </p>

            <Link
              to="/login"
              className="profile-login-button"
            >
              Login
            </Link>

          </div>

        </div>

      </main>
    );
  }


  // =========================
  // USER ORDERS
  // =========================

  const userOrders =
    getUserOrders(user.email);


  return (
    <main className="profile-page">

      <div className="profile-container">


        {/* BACK */}

        <Link
          to="/"
          className="profile-back-button"
        >

          <FaArrowLeft />

          Back to Home

        </Link>


        {/* HEADER */}

        <div className="profile-header">

          <div className="profile-avatar">

            <FaUser />

          </div>


          <div className="profile-header-info">

            <h1>
              {user.name}
            </h1>

            <p>
              Manage your account and orders.
            </p>

          </div>


          <button
            type="button"
            className="profile-logout-button"
            onClick={handleLogout}
          >

            <FaSignOutAlt />

            Logout

          </button>

        </div>


        {/* =========================
            ACCOUNT INFORMATION
        ========================= */}

        <section className="profile-section">

          <h2>
            Account Information
          </h2>


          <div className="profile-info-grid">


            <div className="profile-info-card">

              <FaUser />

              <div>

                <span>
                  Full Name
                </span>

                <strong>
                  {user.name}
                </strong>

              </div>

            </div>


            <div className="profile-info-card">

              <FaEnvelope />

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


        {/* =========================
            ORDER HISTORY
        ========================= */}

        <section className="profile-section">

          <div className="profile-section-header">

            <h2>
              <FaShoppingBag />

              My Orders
            </h2>

            <span className="order-count">

              {userOrders.length} Order
              {userOrders.length !== 1 && "s"}

            </span>

          </div>


          {userOrders.length === 0 ? (

            <div className="profile-empty-orders">

              <FaBox />

              <h3>
                No Orders Yet
              </h3>

              <p>
                You haven't placed any orders yet.
              </p>

              <Link
                to="/shop"
                className="profile-shop-button"
              >
                Start Shopping
              </Link>

            </div>

          ) : (

            <div className="profile-orders">

              {userOrders.map((order) => (

                <div
                  className="profile-order-card"
                  key={order.id}
                >


                  {/* ORDER HEADER */}

                  <div className="profile-order-header">

                    <div>

                      <span>
                        Order ID
                      </span>

                      <strong>
                        #{order.id}
                      </strong>

                    </div>


                    <div>

                      <span>
                        Order Date
                      </span>

                      <strong>
                        {Number.isNaN(new Date(order.orderDate).getTime()) ? order.orderDate : new Date(order.orderDate).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
                      </strong>

                    </div>


                    <div>

                      <span>
                        Status
                      </span>

                      <strong className="order-status">
                        {order.status}
                      </strong>

                    </div>

                  </div>


                  {/* ORDER ITEMS */}

                  <div className="profile-order-items">

                    {order.items.map((item) => (

                      <div
                        className="profile-order-item"
                        key={item.id}
                      >

                        <img
                          src={item.image}
                          alt={item.name}
                          onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = "/product-placeholder.svg"; }}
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

                          {formatCurrency(item.price * item.quantity)}

                        </strong>

                      </div>

                    ))}

                  </div>


                  {/* ORDER TOTAL */}

                  <div className="profile-order-total">

                    <span>
                      Total Amount
                    </span>

                    <strong>

                      {formatCurrency(order.total)}

                    </strong>

                  </div>

                </div>

              ))}

            </div>

          )}

        </section>

      </div>

    </main>
  );
}

export default Profile;