import Hero from "../components/Hero";
import CategoryCard from "../components/CategoryCard";

import "./Home.css";

function Home() {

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

    </main>
  );
}

export default Home;