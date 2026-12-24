import { Link, NavLink, useLocation } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";

export default function Navbar() {
  const { pathname } = useLocation();
  const { favorites } = useApp();
  // keep "Buy / Rent" highlighted on the details page too
  const buyActive = pathname.startsWith("/properties");

  return (
    <header className="navbar">
      <div className="container">
        <Link to="/" className="logo">HomeNest</Link>
        <nav>
          <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>Home</NavLink>
          <NavLink to="/properties" className={buyActive ? "active" : ""}>Buy / Rent</NavLink>
          <NavLink to="/post" className={({ isActive }) => (isActive ? "active" : "")}>Post Property</NavLink>
          <NavLink to="/saved" className={({ isActive }) => (isActive ? "active" : "")}>Saved ({favorites.length})</NavLink>
        </nav>
      </div>
    </header>
  );
}
