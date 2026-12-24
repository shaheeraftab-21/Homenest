import { Link } from "react-router-dom";
import { formatPrice } from "../utils.js";
import { useApp } from "../context/AppContext.jsx";

export default function PropertyCard({ property: p }) {
  const { favorites, toggleFavorite } = useApp();
  const isFav = favorites.includes(p.id);

  return (
    <div className="card">
      <div className="card-img">
        <span className="badge">For {p.purpose}</span>
        <img src={p.image} alt={p.title} />
        <button
          className={"heart" + (isFav ? " on" : "")}
          onClick={() => toggleFavorite(p.id)}
          aria-label={isFav ? "Remove from saved" : "Save property"}
          title={isFav ? "Remove from saved" : "Save property"}
        >
          {isFav ? "\u2665" : "\u2661"}
        </button>
      </div>
      <div className="card-body">
        <div className="price">{formatPrice(p.price, p.purpose)}</div>
        <h3>{p.title}</h3>
        <div className="info">{p.area}, {p.city}</div>
        <div className="info">{p.beds} Beds | {p.baths} Baths | {p.type}</div>
        <Link className="btn" to={`/properties/${p.id}`}>View details</Link>
      </div>
    </div>
  );
}