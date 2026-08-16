import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaGithub,
} from "react-icons/fa";

import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand Section */}
        <div className="footer-brand">

          <Link to="/" className="footer-logo">
            ShopEase
          </Link>

          <p>
            Your trusted destination for quality products,
            great deals, and a seamless shopping experience.
          </p>

          <div className="footer-socials">

            <a
              href="#"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>

            <a
              href="#"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>

            <a
              href="#"
              aria-label="Twitter"
            >
              <FaTwitter />
            </a>

            <a
              href="#"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>

          </div>

        </div>

        {/* Quick Links */}
        <div className="footer-column">

          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>

        </div>

        {/* Customer Service */}
        <div className="footer-column">

          <h3>Customer Service</h3>

          <Link to="/contact">Contact Us</Link>
          <a href="#">FAQ</a>
          <a href="#">Shipping</a>
          <a href="#">Returns</a>

        </div>

        {/* Newsletter */}
        <div className="footer-column footer-newsletter">

          <h3>Stay Updated</h3>

          <p>
            Subscribe to our newsletter and receive
            the latest offers and updates.
          </p>

          <div className="newsletter-form">

            <input
              type="email"
              placeholder="Your email"
            />

            <button type="button">
              Subscribe
            </button>

          </div>

        </div>

      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">

        <p>
          © 2026 ShopEase. All Rights Reserved.
        </p>

        <div className="footer-bottom-links">

          <a href="#">Privacy Policy</a>

          <a href="#">Terms & Conditions</a>

        </div>

      </div>

    </footer>
  );
}

export default Footer;