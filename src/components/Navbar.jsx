import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaHeart, FaUser, FaBars, FaTimes, FaSignOutAlt } from "react-icons/fa";
import { FiSearch } from "react-icons/fi";
import { FaMoon, FaSun } from "react-icons/fa";
import toast from "react-hot-toast";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import "./Navbar.css";

function Navbar() {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const closeMenu = () => setMenuOpen(false);
  const handleSearch = (event) => {
    event.preventDefault();
    const query = searchTerm.trim();
    navigate(query ? `/shop?search=${encodeURIComponent(query)}` : "/shop");
    setSearchTerm("");
    closeMenu();
  };
  const handleLogout = () => {
    logout();
    toast.success("You have been signed out.");
    navigate("/");
    closeMenu();
  };

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="navbar-container">
        <button
          type="button"
          className="mobile-menu-button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <Link to="/" className="navbar-logo" onClick={closeMenu} aria-label="ShopEase home">Shop<span>Ease</span></Link>

        <div className="navbar-links">
          <NavLink to="/" end className={({ isActive }) => `navbar-link${isActive ? " active" : ""}`}>Home</NavLink>
          <NavLink to="/shop" className={({ isActive }) => `navbar-link${isActive ? " active" : ""}`}>Shop</NavLink>
        </div>

        <form className="navbar-search" onSubmit={handleSearch} role="search">
          <label className="sr-only" htmlFor="navbar-search-input">Search products</label>
          <input id="navbar-search-input" type="search" placeholder="Search products..." value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} />
          <button type="submit" aria-label="Search products"><FiSearch /></button>
        </form>

        <div className="navbar-actions">
          <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`} title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
            {theme === "dark" ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
          </button>
          <Link to="/wishlist" className="navbar-icon-wrapper" aria-label={`Wishlist${wishlistCount ? `, ${wishlistCount} items` : ""}`}>
            <FaHeart className="navbar-icon" />
            {wishlistCount > 0 && <span className="navbar-badge">{wishlistCount}</span>}
          </Link>
          <Link to="/cart" className="navbar-icon-wrapper" aria-label={`Shopping cart${cartCount ? `, ${cartCount} items` : ""}`}>
            <FaShoppingCart className="navbar-icon" />
            {cartCount > 0 && <span className="navbar-badge">{cartCount}</span>}
          </Link>
          {user ? (
            <div className="navbar-account-actions">
              <Link to="/profile" className="login-button"><FaUser /><span>{user.name?.split(" ")[0] || "Profile"}</span></Link>
              <button type="button" className="navbar-logout-button" onClick={handleLogout} aria-label="Sign out"><FaSignOutAlt /></button>
            </div>
          ) : (
            <Link to="/login" className="login-button"><FaUser /><span>Login</span></Link>
          )}
        </div>

        <Link to="/cart" className="mobile-cart" aria-label={`Shopping cart, ${cartCount} items`}>
          <FaShoppingCart />{cartCount > 0 && <span className="mobile-cart-badge">{cartCount}</span>}
        </Link>
      </div>

      <div id="mobile-navigation" className={`mobile-menu${menuOpen ? " mobile-menu-open" : ""}`} aria-hidden={!menuOpen}>
        <form className="mobile-search" onSubmit={handleSearch} role="search">
          <label className="sr-only" htmlFor="mobile-search-input">Search products</label>
          <input id="mobile-search-input" type="search" placeholder="Search products..." value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} />
          <button type="submit" aria-label="Search products"><FiSearch /></button>
        </form>
        <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
        <NavLink to="/shop" onClick={closeMenu}>Shop</NavLink>
        <NavLink to="/wishlist" onClick={closeMenu}><FaHeart /> Wishlist ({wishlistCount})</NavLink>
        <button type="button" className="mobile-theme-toggle" onClick={() => { toggleTheme(); closeMenu(); }}>
          {theme === "dark" ? <FaSun /> : <FaMoon />} Switch to {theme === "dark" ? "light" : "dark"} mode
        </button>
        {user ? <>
          <NavLink to="/profile" onClick={closeMenu}><FaUser /> My Profile</NavLink>
          <button type="button" onClick={handleLogout}><FaSignOutAlt /> Sign Out</button>
        </> : <NavLink to="/login" onClick={closeMenu}><FaUser /> Login</NavLink>}
      </div>
    </nav>
  );
}

export default Navbar;
