import { Link, useLocation } from "react-router-dom";
import { FaCheckCircle, FaShoppingBag, FaHome } from "react-icons/fa";
import { readStorage, formatCurrency } from "../utils/storage";
import "./OrderSuccess.css";

function OrderSuccess() {
  const location = useLocation();
  const order = readStorage("latestOrder", null);
  const orderId = location.state?.orderId || order?.id;

  if (!order || !orderId) {
    return (
      <main className="order-success-page">
        <section className="order-success-card">
          <h1>No recent order found</h1>
          <p>Place an order first and your confirmation will appear here.</p>
          <Link to="/shop" className="success-primary-button">Browse products</Link>
        </section>
      </main>
    );
  }

  return (
    <main className="order-success-page">
      <section className="order-success-card">
        <div className="success-icon"><FaCheckCircle /></div>
        <span className="page-eyebrow">Order confirmation</span>
        <h1>Thank you for your order!</h1>
        <p className="success-message">Your ShopEase demo order has been created successfully.</p>
        <div className="success-order-details">
          <div><span>Order ID</span><strong>{order.id}</strong></div>
          <div><span>Order total</span><strong>{formatCurrency(order.total)}</strong></div>
          <div><span>Payment</span><strong>Cash on delivery</strong></div>
          <div><span>Status</span><strong>{order.status || "Processing"}</strong></div>
        </div>
        <div className="success-divider" />
        <p className="success-info">You can review your order and account details from your profile.</p>
        <div className="success-actions">
          <Link to="/profile" className="success-primary-button"><FaShoppingBag /> View my orders</Link>
          <Link to="/shop" className="success-secondary-button"><FaHome /> Continue shopping</Link>
        </div>
        <p className="checkout-demo-note">This is a frontend-only demonstration. No shipment or payment request has been sent.</p>
      </section>
    </main>
  );
}

export default OrderSuccess;
