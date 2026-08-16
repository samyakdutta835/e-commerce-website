import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

import "./Hero.css";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-container">

        {/* Hero Content */}
        <div className="hero-content">

          <span className="hero-tag">
            ✨ New Collection
          </span>

          <h1>
            Discover Products
            <span> You'll Love.</span>
          </h1>

          <p>
            Explore our latest collection of quality products,
            amazing deals, and everything you need in one place.
          </p>

          <div className="hero-buttons">

            <Link to="/shop" className="hero-primary-button">
              Shop Now
              <FaArrowRight />
            </Link>

            <Link to="/shop" className="hero-secondary-button">
              Explore Deals
            </Link>

          </div>

        </div>

        {/* Hero Image */}
        <div className="hero-image-container">

          <div className="hero-image-background"></div>

          <img
            src="https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=800&q=80"
            alt="E-commerce shopping"
            className="hero-image"
          />

          {/* Floating Card */}
          <div className="hero-floating-card">

            <div className="hero-floating-icon">
              🛍️
            </div>

            <div>
              <strong>500+</strong>
              <span>Products Available</span>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;