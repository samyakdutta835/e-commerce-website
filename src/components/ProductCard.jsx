import { Link } from "react-router-dom";
import { FaHeart, FaShoppingCart, FaStar } from "react-icons/fa";
import toast from "react-hot-toast";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { formatCurrency } from "../utils/storage";
import "./ProductCard.css";

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const saved = isInWishlist(product.id);
  const discount = product.oldPrice > product.price
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    if (addToCart(product)) toast.success(`${product.name} added to your cart.`);
    else toast.error(`${product.name} is out of stock.`);
  };
  const handleWishlist = () => {
    if (saved) {
      removeFromWishlist(product.id);
      toast.success("Removed from your wishlist.");
    } else {
      addToWishlist(product);
      toast.success("Added to your wishlist.");
    }
  };

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-container" aria-label={`View ${product.name}`}>
        {product.badge && <span className="product-badge">{product.badge}</span>}
        {discount > 0 && <span className="product-discount-pill">-{discount}%</span>}
        <img src={product.image} alt={product.name} className="product-image" loading="lazy" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = "/product-placeholder.svg"; }} />
      </Link>

      <button type="button" className={`wishlist-button${saved ? " active" : ""}`} onClick={handleWishlist} aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`} aria-pressed={saved}>
        <FaHeart />
      </button>

      <div className="product-content">
        <span className="product-category">{product.category}</span>
        <Link to={`/product/${product.id}`} className="product-name">{product.name}</Link>
        <div className="product-rating" aria-label={`${product.rating} out of 5 stars`}>
          <FaStar /><span>{Number(product.rating).toFixed(1)}</span><span className="product-reviews">({product.reviews} reviews)</span>
        </div>
        <div className="product-price">
          <span className="current-price">{formatCurrency(product.price)}</span>
          {product.oldPrice > product.price && <span className="old-price">{formatCurrency(product.oldPrice)}</span>}
        </div>
        <button type="button" className="add-cart-button" onClick={handleAddToCart} disabled={Number(product.stock) < 1}>
          <FaShoppingCart />{product.stock === 0 ? "Out of Stock" : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
