import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        <span className="brand-icon">GH</span>
        <span>GitHub Explorer</span>
      </Link>

      <a
        className="github-link"
        href="https://github.com"
        target="_blank"
        rel="noreferrer"
      >
        GitHub ↗
      </a>
    </nav>
  );
}

export default Navbar;
