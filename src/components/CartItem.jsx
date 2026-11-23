import { Link } from "react-router-dom";
import { FaMinus, FaPlus, FaTrash } from "react-icons/fa";
import toast from "react-hot-toast";
import { useCart } from "../context/CartContext";
import { formatCurrency } from "../utils/storage";
import "./CartItem.css";

function CartItem({ item }) {
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCart();
  const handleRemove = () => {
    removeFromCart(item.id);
    toast.success(`${item.name} removed from your cart.`);
  };

  return (
    <article className="cart-item">
      <Link to={`/product/${item.id}`} className="cart-item-image"><img src={item.image} alt={item.name} loading="lazy" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = "/product-placeholder.svg"; }} /></Link>
      <div className="cart-item-info">
        <span className="cart-item-category">{item.category}</span>
        <Link to={`/product/${item.id}`} className="cart-item-name">{item.name}</Link>
        <span className="cart-item-price">{formatCurrency(item.price)} each</span>
        <button type="button" className="cart-item-remove" onClick={handleRemove}><FaTrash /> Remove</button>
      </div>
      <div className="cart-item-quantity" aria-label={`Quantity ${item.quantity}`}>
        <button type="button" onClick={() => decreaseQuantity(item.id)} disabled={item.quantity <= 1} aria-label={`Decrease ${item.name} quantity`}><FaMinus /></button>
        <span>{item.quantity}</span>
        <button type="button" onClick={() => increaseQuantity(item.id)} disabled={item.quantity >= (Number(item.stock) || 99)} aria-label={`Increase ${item.name} quantity`}><FaPlus /></button>
      </div>
      <strong className="cart-item-total">{formatCurrency(item.price * item.quantity)}</strong>
    </article>
  );
}

export default CartItem;
