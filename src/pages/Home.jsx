import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import CategoryCard from "../components/CategoryCard";
import ProductCard from "../components/ProductCard";
import Newsletter from "../components/Newsletter";
import products from "../data/products";
import "./Home.css";

const categoryIcons = {
  Electronics: "🎧",
  Fashion: "👜",
  Shoes: "👟",
  Home: "🏡",
};

const features = [
  { id: 1, icon: "🚚", title: "Reliable Delivery", description: "Clear delivery updates and careful handling for every order." },
  { id: 2, icon: "🔒", title: "A Safer Experience", description: "Your demo account data stays in this browser. Real payments are not enabled." },
  { id: 3, icon: "↩️", title: "Helpful Support", description: "A simple shopping experience from discovery through checkout." },
  { id: 4, icon: "⭐", title: "Curated Finds", description: "Explore a focused collection across everyday categories." },
];

function Home() {
  const categories = [...new Set(products.map((product) => product.category))].map((name, index) => ({
    id: `${name}-${index}`,
    name,
    icon: categoryIcons[name] || "🛍️",
    items: products.filter((product) => product.category === name).length,
  }));

  const featuredProducts = [...products].sort((a, b) => b.rating - a.rating).slice(0, 4);

  return (
    <main className="home">
      <Hero />

      <section className="categories-section">
        <div className="section-container">
          <div className="section-heading">
            <span>Browse by interest</span>
            <h2>Shop by Category</h2>
            <p>Explore our current collection and find something that fits your day.</p>
          </div>
          <div className="categories-grid">
            {categories.map((category) => <CategoryCard key={category.id} category={category} />)}
          </div>
        </div>
      </section>

      <section className="featured-products-section">
        <div className="section-container">
          <div className="section-heading section-heading-row">
            <div>
              <span>Picked for you</span>
              <h2>Featured Products</h2>
              <p>Customer favourites from the ShopEase collection.</p>
            </div>
            <Link to="/shop" className="text-link">View all products <span aria-hidden="true">→</span></Link>
          </div>
          <div className="products-grid">
            {featuredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </section>

      <section className="offer-section">
        <div className="offer-container">
          <div className="offer-content">
            <span className="offer-tag">A little something for your day</span>
            <h2>Good finds. <span>Better everyday.</span></h2>
            <p>Browse useful everyday picks across tech, fashion, footwear, and home essentials.</p>
            <Link to="/shop" className="offer-button">Explore the collection <span aria-hidden="true">→</span></Link>
          </div>
          <div className="offer-visual" aria-hidden="true">
            <div className="offer-circle">🛍️</div>
            <div className="offer-discount"><strong>{products.length}</strong><span>CURATED<br />FINDS</span></div>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="section-container">
          <div className="section-heading">
            <span>The ShopEase promise</span>
            <h2>A better way to shop</h2>
            <p>Thoughtful details make browsing and buying feel simpler.</p>
          </div>
          <div className="features-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.id}>
                <div className="feature-icon" aria-hidden="true">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </main>
  );
}

export default Home;
