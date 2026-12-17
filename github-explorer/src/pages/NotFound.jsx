import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="container not-found">
      <span className="not-found-code">404</span>
      <h1>Page not found</h1>
      <p>The page you are looking for doesn't exist.</p>
      <Link to="/" className="primary-link">
        Return to Home
      </Link>
    </main>
  );
}

export default NotFound;
