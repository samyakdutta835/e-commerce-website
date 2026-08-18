import { useState } from "react";
import { FaPaperPlane } from "react-icons/fa";

import "./Newsletter.css";

function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!email.trim()) {
      return;
    }

    alert("Thank you for subscribing!");

    setEmail("");
  };

  return (
    <section className="newsletter-section">

      <div className="newsletter-container">

        {/* Icon */}
        <div className="newsletter-icon">
          📩
        </div>

        {/* Content */}
        <div className="newsletter-content">

          <span>
            Stay Updated
          </span>

          <h2>
            Subscribe to Our Newsletter
          </h2>

          <p>
            Get the latest products, exclusive offers,
            and special deals delivered directly to
            your inbox.
          </p>

        </div>

        {/* Form */}
        <form
          className="newsletter-form"
          onSubmit={handleSubmit}
        >

          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <button type="submit">
            <span>Subscribe</span>
            <FaPaperPlane />
          </button>

        </form>

      </div>

    </section>
  );
}

export default Newsletter;