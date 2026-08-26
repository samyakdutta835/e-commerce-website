import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

import {
  FaShoppingCart,
  FaHeart,
  FaUser,
  FaBars,
  FaTimes,
} from "react-icons/fa";

import { FiSearch } from "react-icons/fi";

import "./Navbar.css";


function Navbar() {
  const { cartCount } = useCart();

  const { wishlistCount } = useWishlist();

  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");


  // =========================
  // CLOSE MOBILE MENU
  // =========================

  const closeMenu = () => {
    setMenuOpen(false);
  };


  // =========================
  // HANDLE SEARCH
  // =========================

  const handleSearch = (event) => {
    event.preventDefault();

    const search = searchTerm.trim();

    if (search) {
      navigate(
        `/shop?search=${encodeURIComponent(search)}`
      );
    } else {
      navigate("/shop");
    }

    setSearchTerm("");
  };


  return (
    <nav className="navbar">

      <div className="navbar-container">


        {/* MOBILE MENU BUTTON */}

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>


        {/* LOGO */}

        <Link
          to="/"
          className="navbar-logo"
          onClick={closeMenu}
        >
          ShopEase
        </Link>


        {/* DESKTOP NAVIGATION */}

        <div className="navbar-links">

          <Link
            to="/"
            className="navbar-link"
          >
            Home
          </Link>

          <Link
            to="/shop"
            className="navbar-link"
          >
            Shop
          </Link>

        </div>


        {/* SEARCH */}

        <form
          className="navbar-search"
          onSubmit={handleSearch}
        >

          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(event) =>
              setSearchTerm(event.target.value)
            }
          />

          <button
            type="submit"
            aria-label="Search"
          >
            <FiSearch />
          </button>

        </form>


        {/* RIGHT SIDE ACTIONS */}

        <div className="navbar-actions">


          {/* WISHLIST */}

          <Link
            to="/wishlist"
            className="navbar-icon-wrapper"
            aria-label="Wishlist"
          >

            <FaHeart className="navbar-icon" />

            {wishlistCount > 0 && (
              <span className="navbar-badge">
                {wishlistCount}
              </span>
            )}

          </Link>


          {/* CART */}

          <Link
            to="/cart"
            className="navbar-icon-wrapper"
            aria-label="Shopping cart"
          >

            <FaShoppingCart className="navbar-icon" />

            {cartCount > 0 && (
              <span className="navbar-badge">
                {cartCount}
              </span>
            )}

          </Link>


          {/* LOGIN */}

          <Link
            to="/login"
            className="login-button"
          >
            <FaUser />

            <span>
              Login
            </span>

          </Link>

        </div>


        {/* MOBILE CART */}

        <Link
          to="/cart"
          className="mobile-cart"
          aria-label="Shopping cart"
        >

          <FaShoppingCart />

          {cartCount > 0 && (
            <span className="mobile-cart-badge">
              {cartCount}
            </span>
          )}

        </Link>

      </div>


      {/* MOBILE MENU */}

      <div
        className={`mobile-menu ${
          menuOpen
            ? "mobile-menu-open"
            : ""
        }`}
      >

        <Link
          to="/"
          onClick={closeMenu}
        >
          Home
        </Link>


        <Link
          to="/shop"
          onClick={closeMenu}
        >
          Shop
        </Link>


        <Link
          to="/wishlist"
          onClick={closeMenu}
        >
          <FaHeart />
          Wishlist
        </Link>


        <Link
          to="/login"
          onClick={closeMenu}
        >
          <FaUser />
          Login
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;