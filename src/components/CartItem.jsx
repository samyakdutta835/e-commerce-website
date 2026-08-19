import {
  FaMinus,
  FaPlus,
  FaTrash,
} from "react-icons/fa";

import { useCart } from "../context/CartContext";

import "./CartItem.css";

function CartItem({ item }) {
  const {
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  const itemTotal = item.price * item.quantity;

  return (
    <div className="cart-item">

      {/* Product Image */}
      <div className="cart-item-image">
        <img
          src={item.image}
          alt={item.name}
        />
      </div>


      {/* Product Information */}
      <div className="cart-item-info">

        <span className="cart-item-category">
          {item.category}
        </span>

        <h3>
          {item.name}
        </h3>

        <span className="cart-item-price">
          ₹{item.price.toLocaleString("en-IN")}
        </span>

      </div>


      {/* Quantity */}
      <div className="cart-item-quantity">

        <button
          type="button"
          onClick={() =>
            decreaseQuantity(item.id)
          }
          aria-label="Decrease quantity"
        >
          <FaMinus />
        </button>

        <span>
          {item.quantity}
        </span>

        <button
          type="button"
          onClick={() =>
            increaseQuantity(item.id)
          }
          aria-label="Increase quantity"
        >
          <FaPlus />
        </button>

      </div>


      {/* Total */}
      <div className="cart-item-total">
        ₹{itemTotal.toLocaleString("en-IN")}
      </div>


      {/* Remove */}
      <button
        type="button"
        className="cart-item-remove"
        onClick={() =>
          removeFromCart(item.id)
        }
        aria-label="Remove item"
      >
        <FaTrash />
      </button>

    </div>
  );
}

export default CartItem;