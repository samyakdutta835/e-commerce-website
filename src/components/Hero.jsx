import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import products from "../data/products";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <span className="hero-tag">A fresh way to discover</span>
          <h1>Find the things <span>you’ll love.</span></h1>
          <p>Explore considered picks for your everyday life, from useful tech to effortless style and home essentials.</p>
          <div className="hero-buttons">
            <Link to="/shop" className="hero-primary-button">Shop the collection <FaArrowRight /></Link>
            <Link to="/shop" className="hero-secondary-button">Explore products</Link>
          </div>
          <div className="hero-trust-line"><span>✓ Curated everyday picks</span><span>✓ Simple demo checkout</span></div>
        </div>
        <div className="hero-image-container">
          <div className="hero-image-background" />
          <img src="https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=1000&q=85" alt="A curated selection of shopping products" className="hero-image" fetchPriority="high" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = "/product-placeholder.svg"; }} />
          <div className="hero-floating-card"><div className="hero-floating-icon">✦</div><div><strong>{products.length} picks</strong><span>Ready to explore</span></div></div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
