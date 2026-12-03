import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaCreditCard, FaMoneyBillWave, FaTruck, FaLock } from "react-icons/fa";
import toast from "react-hot-toast";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useOrders } from "../context/OrderContext";
import { formatCurrency } from "../utils/storage";
import { validateDeliveryInfo } from "../utils/checkout";
import "./Checkout.css";

function Checkout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartItems, cartTotal, shippingCost, orderTotal, clearCart } = useCart();
  const { user } = useAuth();
  const { addOrder } = useOrders();
  const [shippingInfo, setShippingInfo] = useState({
    fullName: user?.name || "",
    email: user?.email || "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setShippingInfo((current) => ({ ...current, [name]: value }));
  };

  const handlePlaceOrder = (event) => {
    event.preventDefault();
    if (!user) {
      toast.error("Please sign in before placing an order.");
      navigate("/login", { state: { from: location.pathname } });
      return;
    }
    if (!cartItems.length) {
      toast.error("Your cart is empty.");
      navigate("/shop");
      return;
    }
    const deliveryError = validateDeliveryInfo(shippingInfo);
    if (deliveryError === "incomplete") {
      toast.error("Please complete every delivery field.");
      return;
    }
    if (deliveryError === "phone") {
      toast.error("Enter a valid 10-digit phone number.");
      return;
    }
    if (deliveryError === "pincode") {
      toast.error("Enter a valid 6-digit PIN code.");
      return;
    }

    const newOrder = {
      userId: user.email,
      customer: { name: shippingInfo.fullName.trim(), email: shippingInfo.email.trim(), phone: shippingInfo.phone.trim() },
      address: {
        address: shippingInfo.address.trim(),
        city: shippingInfo.city.trim(),
        state: shippingInfo.state.trim(),
        pincode: shippingInfo.pincode.trim(),
      },
      items: cartItems.map((item) => ({ ...item })),
      paymentMethod: "cod",
      subtotal: cartTotal,
      shipping: shippingCost,
      total: orderTotal,
    };

    const placedOrder = addOrder(newOrder);
    clearCart();
    toast.success("Your order has been placed.");
    navigate("/order-success", { state: { orderId: placedOrder.id } });
  };

  if (!cartItems.length) {
    return (
      <main className="checkout-page">
        <div className="checkout-empty"><h1>Your cart is empty</h1><p>Add a few products before checking out.</p><Link to="/shop" className="checkout-back-shop"><FaArrowLeft /> Back to shop</Link></div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="checkout-page">
        <div className="checkout-empty checkout-login-prompt">
          <FaLock className="checkout-prompt-icon" />
          <h1>Sign in to continue</h1>
          <p>Your cart will be saved while you sign in or create an account.</p>
          <Link to="/login" state={{ from: "/checkout" }} className="checkout-back-shop">Sign in</Link>
          <Link to="/register" state={{ from: "/checkout" }} className="checkout-prompt-secondary">Create an account</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="checkout-container">
        <Link to="/cart" className="checkout-back"><FaArrowLeft /> Back to cart</Link>
        <div className="checkout-heading"><span className="page-eyebrow">Almost there</span><h1>Checkout</h1><p>Enter your delivery details to place your order.</p></div>
        <div className="checkout-content">
          <form className="checkout-form" onSubmit={handlePlaceOrder}>
            <section className="checkout-section">
              <h2><FaTruck /> Delivery information</h2>
              <div className="checkout-form-grid">
                <div className="checkout-input-group">
                  <label htmlFor="fullName">Full name</label>
                  <input id="fullName" type="text" name="fullName" value={shippingInfo.fullName} onChange={handleChange} placeholder="Enter your full name" autoComplete="name" minLength="2" required />
                </div>
                <div className="checkout-input-group">
                  <label htmlFor="email">Email address</label>
                  <input id="email" type="email" name="email" value={shippingInfo.email} onChange={handleChange} placeholder="you@example.com" autoComplete="email" required />
                </div>
                <div className="checkout-input-group">
                  <label htmlFor="phone">Phone number</label>
                  <input id="phone" type="tel" name="phone" value={shippingInfo.phone} onChange={handleChange} placeholder="10-digit mobile number" autoComplete="tel" inputMode="numeric" pattern="[0-9]{10}" title="Enter a 10-digit phone number" required />
                </div>
                <div className="checkout-input-group checkout-full-width">
                  <label htmlFor="address">Street address</label>
                  <textarea id="address" name="address" value={shippingInfo.address} onChange={handleChange} placeholder="House number, street, area" autoComplete="street-address" rows="3" required />
                </div>
                <div className="checkout-input-group">
                  <label htmlFor="city">City</label>
                  <input id="city" type="text" name="city" value={shippingInfo.city} onChange={handleChange} placeholder="City" autoComplete="address-level2" required />
                </div>
                <div className="checkout-input-group">
                  <label htmlFor="state">State</label>
                  <input id="state" type="text" name="state" value={shippingInfo.state} onChange={handleChange} placeholder="State" autoComplete="address-level1" required />
                </div>
                <div className="checkout-input-group">
                  <label htmlFor="pincode">PIN code</label>
                  <input id="pincode" type="text" name="pincode" value={shippingInfo.pincode} onChange={handleChange} placeholder="6-digit PIN code" autoComplete="postal-code" inputMode="numeric" pattern="[0-9]{6}" title="Enter a 6-digit PIN code" required />
                </div>
              </div>
            </section>

            <section className="checkout-section">
              <h2><FaCreditCard /> Payment method</h2>
              <div className="payment-methods">
                <label className="payment-option active">
                  <input type="radio" name="paymentMethod" value="cod" defaultChecked />
                  <FaMoneyBillWave />
                  <span><strong>Cash on delivery</strong><small>Pay when your order arrives</small></span>
                </label>
                <div className="payment-option payment-option-disabled" aria-disabled="true">
                  <FaCreditCard />
                  <span><strong>Online payment</strong><small>Not configured in this frontend demo</small></span>
                  <span className="coming-soon-label">Coming soon</span>
                </div>
              </div>
              <p className="checkout-demo-note">No real payment is processed. Connect a trusted payment gateway on the backend before enabling online payments.</p>
            </section>

            <button type="submit" className="place-order-button"><FaLock /> Place order · {formatCurrency(orderTotal)}</button>
          </form>

          <aside className="checkout-summary">
            <h2>Your order</h2>
            <div className="checkout-summary-items">
              {cartItems.map((item) => <div className="checkout-summary-item" key={item.id}><img src={item.image} alt="" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = "/product-placeholder.svg"; }} /><div><strong>{item.name}</strong><span>Qty: {item.quantity}</span></div><strong>{formatCurrency(item.price * item.quantity)}</strong></div>)}
            </div>
            <div className="summary-row"><span>Subtotal</span><span>{formatCurrency(cartTotal)}</span></div>
            <div className="summary-row"><span>Shipping</span><span>{shippingCost === 0 ? "Free" : formatCurrency(shippingCost)}</span></div>
            <div className="summary-divider" />
            <div className="summary-total"><span>Total</span><span>{formatCurrency(orderTotal)}</span></div>
            <p className="checkout-secure-note"><FaLock /> Your details are stored only in this browser demo.</p>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default Checkout;
