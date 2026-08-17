import { Link } from "react-router-dom";

import "./CategoryCard.css";

function CategoryCard({ category }) {
  return (
    <Link
      to={`/shop?category=${category.name}`}
      className="category-card"
    >
      <div className="category-icon">
        {category.icon}
      </div>

      <h3>{category.name}</h3>

      <span>
        {category.items} Products
      </span>
    </Link>
  );
}

export default CategoryCard;