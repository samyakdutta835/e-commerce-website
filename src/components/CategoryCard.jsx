import { Link } from "react-router-dom";
import "./CategoryCard.css";

function CategoryCard({ category }) {
  return (
    <Link to={`/shop?category=${encodeURIComponent(category.name)}`} className="category-card" aria-label={`Shop ${category.name}, ${category.items} products`}>
      <div className="category-icon" aria-hidden="true">{category.icon}</div>
      <h3>{category.name}</h3>
      <span>{category.items} {category.items === 1 ? "Product" : "Products"}</span>
    </Link>
  );
}

export default CategoryCard;
