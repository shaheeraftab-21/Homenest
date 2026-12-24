import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import PropertyList from "../components/PropertyList.jsx";
import DataState from "../components/DataState.jsx";

export default function Saved() {
  const { properties, favorites } = useApp();
  const saved = properties.filter((p) => favorites.includes(p.id));

  return (
    <>
      <div className="page-head">
        <div className="container">
          <h1>Saved properties</h1>
          <p>Your shortlist, kept in this browser.</p>
        </div>
      </div>
      <section className="section">
      <div className="container">
        <DataState>
        {saved.length === 0 ? (
          <div className="empty box">
            <h3>No saved properties yet</h3>
            <p>Tap the heart on any property to keep it here.</p>
            <Link to="/properties" className="btn">Browse properties</Link>
          </div>
        ) : (
          <PropertyList list={saved} />
        )}
        </DataState>
      </div>
    </section>
    </>
  );
}