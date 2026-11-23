import { Link } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaTwitter } from "react-icons/fa";
import "./footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">Shop<span>Ease</span></Link>
          <p>A thoughtful demo storefront for discovering everyday favourites across tech, fashion, footwear, and home.</p>
          <div className="footer-socials" aria-hidden="true">
            <span><FaInstagram /></span>
            <span><FaFacebookF /></span>
            <span><FaTwitter /></span>
          </div>
        </div>
        <div className="footer-column">
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop all</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/cart">Shopping cart</Link>
        </div>
        <div className="footer-column">
          <h3>Your account</h3>
          <Link to="/profile">My profile & orders</Link>
          <Link to="/login">Sign in</Link>
          <Link to="/register">Create account</Link>
          <Link to="/checkout">Checkout</Link>
        </div>
        <div className="footer-column footer-note">
          <h3>Demo store</h3>
          <p>This project currently uses browser storage and sample products. Connect a backend and payment provider before accepting real orders.</p>
        </div>
      </div>
      <div className="footer-bottom"><p>© {new Date().getFullYear()} ShopEase. Frontend demonstration project.</p><p>Made for a smoother shopping experience.</p></div>
    </footer>
  );
}

export default Footer;
