import { Link } from "react-router-dom";
import { FaShoppingCart, FaTrash, FaArrowLeft, FaShieldAlt } from "react-icons/fa";
import toast from "react-hot-toast";
import { useCart, FREE_SHIPPING_THRESHOLD } from "../context/CartContext";
import CartItem from "../components/CartItem";
import { formatCurrency } from "../utils/storage";
import "./Cart.css";

function Cart() {
  const { cartItems, cartTotal, shippingCost, orderTotal, clearCart } = useCart();

  const handleClearCart = () => {
    if (!cartItems.length) return;
    clearCart();
    toast.success("Your cart has been cleared.");
  };

  if (!cartItems.length) {
    return (
      <main className="cart-page">
        <div className="cart-container">
          <div className="empty-cart">
            <FaShoppingCart className="empty-cart-icon" />
            <h1>Your cart is waiting</h1>
            <p>There’s nothing here yet. Explore the collection and add something you love.</p>
            <Link to="/shop" className="continue-shopping-button"><FaArrowLeft /> Explore products</Link>
          </div>
        </div>
      </main>
    );
  }

  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - cartTotal);
  const shippingProgress = Math.min(100, (cartTotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <main className="cart-page">
      <div className="cart-container">
        <div className="cart-header">
          <div><span className="page-eyebrow">Your bag</span><h1>Shopping Cart</h1><p>{cartItems.reduce((count, item) => count + item.quantity, 0)} items ready for checkout</p></div>
          <button type="button" className="clear-cart-button" onClick={handleClearCart}><FaTrash /> Clear cart</button>
        </div>

        <div className="shipping-progress-card">
          {amountToFreeShipping > 0 ? <p>Add <strong>{formatCurrency(amountToFreeShipping)}</strong> more to unlock free shipping.</p> : <p><strong>You’ve unlocked free shipping!</strong></p>}
          <div className="shipping-progress-track"><span style={{ width: `${shippingProgress}%` }} /></div>
        </div>

        <div className="cart-content">
          <div className="cart-items">{cartItems.map((item) => <CartItem key={item.id} item={item} />)}</div>
          <aside className="cart-summary">
            <h2>Order summary</h2>
            <div className="summary-row"><span>Subtotal</span><span>{formatCurrency(cartTotal)}</span></div>
            <div className="summary-row"><span>Shipping</span><span>{shippingCost === 0 ? "Free" : formatCurrency(shippingCost)}</span></div>
            <div className="summary-divider" />
            <div className="summary-total"><span>Total</span><span>{formatCurrency(orderTotal)}</span></div>
            <p className="summary-shipping-note">{FREE_SHIPPING_THRESHOLD > cartTotal ? `Free shipping on orders over ${formatCurrency(FREE_SHIPPING_THRESHOLD)}.` : "Your order qualifies for free shipping."}</p>
            <Link to="/checkout" className="checkout-button">Continue to checkout</Link>
            <Link to="/shop" className="cart-continue-shopping"><FaArrowLeft /> Continue shopping</Link>
            <div className="cart-secure-note"><FaShieldAlt /><span>Demo checkout. No real payment is collected.</span></div>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default Cart;
