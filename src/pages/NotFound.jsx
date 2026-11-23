import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import "./NotFound.css";

function NotFound() {
  return (
    <main className="not-found-page">
      <span className="not-found-code">404</span>
      <h1>Page not found</h1>
      <p>The page you’re looking for may have moved or no longer exists.</p>
      <Link to="/" className="not-found-button"><FaArrowLeft /> Back to home</Link>
    </main>
  );
}

export default NotFound;
