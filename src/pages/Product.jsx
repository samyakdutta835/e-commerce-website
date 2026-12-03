import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FaHeart, FaShoppingCart, FaStar, FaMinus, FaPlus, FaArrowLeft, FaTruck, FaUndo } from "react-icons/fa";
import toast from "react-hot-toast";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import products from "../data/products";
import { formatCurrency } from "../utils/storage";
import "./product.css";

function Product() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [quantity, setQuantity] = useState(1);
  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <main className="product-not-found">
        <div><h1>Product not found</h1><p>We couldn’t find the item you’re looking for.</p><Link to="/shop">Back to shop</Link></div>
      </main>
    );
  }

  const saved = isInWishlist(product.id);
  const stock = Number(product.stock) || 0;
  const discount = product.oldPrice > product.price ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;
  const setSafeQuantity = (value) => setQuantity(Math.min(stock || 1, Math.max(1, value)));

  const handleAddToCart = () => {
    if (addToCart(product, quantity)) toast.success(`${product.name} added to your cart.`);
    else toast.error(`${product.name} is out of stock.`);
  };

  const handleBuyNow = () => {
    if (stock < 1) return;
    addToCart(product, quantity);
    navigate("/checkout");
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
    <main className="product-page">
      <div className="product-container">
        <Link to="/shop" className="product-back-button"><FaArrowLeft /> Back to shop</Link>
      </div>
      <section className="product-details-section">
        <div className="product-container">
          <div className="product-details">
            <div className="product-details-image">
              {product.badge && <span className="product-details-badge">{product.badge}</span>}
              {discount > 0 && <span className="product-discount-pill">-{discount}%</span>}
              <img src={product.image} alt={product.name} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = "/product-placeholder.svg"; }} />
            </div>

            <div className="product-details-info">
              <span className="product-details-category">{product.category}</span>
              <h1>{product.name}</h1>
              <div className="product-details-rating" aria-label={`${product.rating} out of 5 stars`}>
                <div className="details-stars" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((star) => <FaStar key={star} style={{ opacity: Math.max(0.18, Math.min(1, product.rating - star)) }} />)}
                </div>
                <span>{Number(product.rating).toFixed(1)}</span>
                <span className="details-reviews">({product.reviews} reviews)</span>
              </div>

              <div className="product-details-price">
                <span className="details-current-price">{formatCurrency(product.price)}</span>
                {product.oldPrice > product.price && <span className="details-old-price">{formatCurrency(product.oldPrice)}</span>}
                {discount > 0 && <span className="details-discount">{discount}% off</span>}
              </div>

              <p className="product-description">{product.description || `Explore the ${product.name}, a useful addition to your everyday essentials.`}</p>
              <div className="product-divider" />

              <div className="quantity-section">
                <span>Quantity</span>
                <div className="quantity-control">
                  <button type="button" onClick={() => setSafeQuantity(quantity - 1)} disabled={quantity <= 1} aria-label="Decrease quantity"><FaMinus /></button>
                  <span aria-live="polite">{quantity}</span>
                  <button type="button" onClick={() => setSafeQuantity(quantity + 1)} disabled={quantity >= stock} aria-label="Increase quantity"><FaPlus /></button>
                </div>
                <span className="product-stock-note">{stock > 0 ? `${stock} available` : "Out of stock"}</span>
              </div>

              <div className="product-actions">
                <button type="button" className="product-add-cart" onClick={handleAddToCart} disabled={stock < 1}><FaShoppingCart /> Add to cart</button>
                <button type="button" className={`product-wishlist-button${saved ? " active" : ""}`} onClick={handleWishlist} aria-label={saved ? "Remove from wishlist" : "Add to wishlist"} aria-pressed={saved}><FaHeart /></button>
              </div>
              <button type="button" className="buy-now-button" onClick={handleBuyNow} disabled={stock < 1}>Buy now</button>

              <div className="product-extra-info">
                <div><FaTruck /><span>Delivery details shown during checkout</span></div>
                <div><FaUndo /><span>Demo storefront — return policies need a backend workflow</span></div>
                <div><FaStar /><span>Rated {Number(product.rating).toFixed(1)} by {product.reviews} customers</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="product-description-panel product-container">
        <h2>About this product</h2>
        <p>{product.description || `Explore the ${product.name}, available in the ${product.category} collection.`}</p>
      </section>
    </main>
  );
}

export default Product;
