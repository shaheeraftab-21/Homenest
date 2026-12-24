import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3>HomeNest</h3>
          <p>Houses and flats to buy or rent.</p>
        </div>
        <nav>
          <Link to="/properties">Buy / Rent</Link>
          <Link to="/post">Post Property</Link>
          <Link to="/saved">Saved</Link>
        </nav>
      </div>
      <p className="copy">&copy; 2026 HomeNest | Web Technologies Project</p>
    </footer>
  );
}