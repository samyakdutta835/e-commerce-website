import { Link } from "react-router-dom";

import Hero from "../components/Hero";
import CategoryCard from "../components/CategoryCard";
import ProductCard from "../components/ProductCard";
import Newsletter from "../components/Newsletter";

import products from "../data/products";

import "./Home.css";

function Home() {

  // category section starts from here

  const categories = [
    {
      id: 1,
      name: "Electronics",
      icon: "📱",
      items: 120,
    },
    {
      id: 2,
      name: "Fashion",
      icon: "👕",
      items: 250,
    },
    {
      id: 3,
      name: "Beauty",
      icon: "💄",
      items: 85,
    },
    {
      id: 4,
      name: "Home",
      icon: "🏠",
      items: 150,
    },
    {
      id: 5,
      name: "Sports",
      icon: "⚽",
      items: 95,
    },
    {
      id: 6,
      name: "Books",
      icon: "📚",
      items: 180,
    },
    {
      id: 7,
      name: "Shoes",
      icon: "👟",
      items: 110,
    },
    {
      id: 8,
      name: "Jewelry",
      icon: "💎",
      items: 75,
    },
  ];

  const features = [
    {
      id: 1,
      icon: "🚚",
      title: "Fast Delivery",
      description: "Get your orders delivered quickly and safely.",
    },
    {
      id: 2,
      icon: "🔒",
      title: "Secure Payment",
      description: "Your payments and personal information are protected.",
    },
    {
      id: 3,
      icon: "↩️",
      title: "Easy Returns",
      description: "Enjoy a simple and hassle-free return process.",
    },
    {
      id: 4,
      icon: "⭐",
      title: "Quality Products",
      description: "We offer carefully selected products you can trust.",
    },
  ];

  return (
    <main className="home">

      {/* Hero */}
      <Hero />

      {/* Categories */}
      <section className="categories-section">

        <div className="section-container">

          <div className="section-heading">

            <span>Explore</span>

            <h2>
              Shop By Category
            </h2>

            <p>
              Find everything you need from our
              wide range of categories.
            </p>

          </div>

          <div className="categories-grid">

            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
              />
            ))}

          </div>

        </div>

      </section>

      {/* ends here       */}

      {/* Featured Products */}
      <section className="featured-products-section">

        <div className="section-container">

          <div className="section-heading">

            <span>Our Collection</span>

            <h2>
              Featured Products
            </h2>

            <p>
              Discover some of our most popular products
              selected just for you.
            </p>

          </div>

          <div className="products-grid">

            {products.slice(0, 8).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

          </div>

        </div>

      </section>

      {/* Special Offer */}
      <section className="offer-section">

        <div className="offer-container">

          <div className="offer-content">

            <span className="offer-tag">
              🔥 Limited Time Offer
            </span>

            <h2>
              Get Up To <span>50% OFF</span>
            </h2>

            <p>
              Don't miss out on our biggest deals.
              Grab your favorite products before
              the offer ends.
            </p>

            <Link
              to="/shop"
              className="offer-button"
            >
              Shop Deals
            </Link>

          </div>

          <div className="offer-visual">

            <div className="offer-circle">
              🛍️
            </div>

            <div className="offer-discount">
              <strong>50%</strong>
              <span>OFF</span>
            </div>

          </div>

        </div>

      </section>

      {/* Why Choose Us */}
      <section className="features-section">

        <div className="section-container">

          <div className="section-heading">

            <span>Why Shop With Us</span>

            <h2>
              Why Choose ShopEase?
            </h2>

            <p>
              We make online shopping simple, secure,
              and enjoyable for everyone.
            </p>

          </div>

          <div className="features-grid">

            {features.map((feature) => (
              <div
                className="feature-card"
                key={feature.id}
              >

                <div className="feature-icon">
                  {feature.icon}
                </div>

                <h3>
                  {feature.title}
                </h3>

                <p>
                  {feature.description}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* Why Choose Us */}
      <section className="features-section">

        <div className="section-container">

          <div className="section-heading">

            <span>Why Shop With Us</span>

            <h2>
              Why Choose ShopEase?
            </h2>

            <p>
              We make online shopping simple, secure,
              and enjoyable for everyone.
            </p>

          </div>

          <div className="features-grid">

            {features.map((feature) => (
              <div
                className="feature-card"
                key={feature.id}
              >

                <div className="feature-icon">
                  {feature.icon}
                </div>

                <h3>
                  {feature.title}
                </h3>

                <p>
                  {feature.description}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* Newsletter */}
      <Newsletter />

    </main>
  );
}

export default Home;