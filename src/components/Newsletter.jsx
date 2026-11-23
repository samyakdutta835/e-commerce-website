import { useState } from "react";
import { FaPaperPlane } from "react-icons/fa";
import toast from "react-hot-toast";
import { readStorage, writeStorage } from "../utils/storage";
import "./Newsletter.css";

function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail) return;
    const savedSubscriptions = readStorage("newsletterSubscriptions", []);
    const subscriptions = Array.isArray(savedSubscriptions) ? savedSubscriptions : [];
    if (subscriptions.includes(cleanEmail)) {
      toast("This email is already subscribed.");
    } else {
      writeStorage("newsletterSubscriptions", [...subscriptions, cleanEmail]);
      toast.success("Thanks for subscribing!");
    }
    setEmail("");
  };

  return (
    <section className="newsletter-section">
      <div className="newsletter-container">
        <div className="newsletter-icon" aria-hidden="true">✉️</div>
        <div className="newsletter-content">
          <span>Stay in the loop</span>
          <h2>Get the good stuff first</h2>
          <p>Subscribe for product updates and shopping inspiration. This frontend demo saves the subscription in your browser only.</p>
        </div>
        <form className="newsletter-form" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="newsletter-email">Email address</label>
          <input id="newsletter-email" type="email" placeholder="Enter your email address" value={email} onChange={(event) => setEmail(event.target.value)} required />
          <button type="submit"><span>Subscribe</span><FaPaperPlane /></button>
        </form>
      </div>
    </section>
  );
}

export default Newsletter;
