import { useState } from "react";
import { Link } from "react-router-dom";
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
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* Logo */}
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          ShopEase
        </Link>

        {/* Desktop Navigation */}
        <div className="navbar-links">
          <Link to="/" className="navbar-link">
            Home
          </Link>

          <Link to="/shop" className="navbar-link">
            Shop
          </Link>
        </div>

        {/* Search */}
        <div className="navbar-search">
          <input
            type="text"
            placeholder="Search products..."
          />

          <button type="button" aria-label="Search">
            <FiSearch />
          </button>
        </div>

        {/* Right Side Actions */}
        <div className="navbar-actions">

          {/* Wishlist */}
          <Link
            to="/wishlist"
            className="navbar-icon-wrapper"
            aria-label="Wishlist"
          >
            <FaHeart className="navbar-icon" />
            <span className="navbar-badge">0</span>
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="navbar-icon-wrapper"
            aria-label="Shopping cart"
          >
            <FaShoppingCart className="navbar-icon" />
            <span className="navbar-badge">0</span>
          </Link>

          {/* Login */}
          <Link to="/login" className="login-button">
            <FaUser />
            <span>Login</span>
          </Link>

        </div>

        {/* Mobile Cart */}
        <Link
          to="/cart"
          className="mobile-cart"
          aria-label="Shopping cart"
        >
          <FaShoppingCart />

          <span className="mobile-cart-badge">0</span>
        </Link>

      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? "mobile-menu-open" : ""}`}>

        <Link to="/" onClick={closeMenu}>
          Home
        </Link>

        <Link to="/shop" onClick={closeMenu}>
          Shop
        </Link>

        <Link to="/wishlist" onClick={closeMenu}>
          <FaHeart />
          Wishlist
        </Link>

        <Link to="/login" onClick={closeMenu}>
          <FaUser />
          Login
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;