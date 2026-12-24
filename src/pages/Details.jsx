import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import { formatPrice } from "../utils.js";
import InquiryForm from "../components/InquiryForm.jsx";
import DataState from "../components/DataState.jsx";

export default function Details() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { properties, favorites, toggleFavorite, removeProperty } = useApp();
  const [deleteError, setDeleteError] = useState("");
  const [confirming, setConfirming] = useState(false);
  const p = properties.find((x) => x.id === id);

  useEffect(() => {
    document.title = p ? p.title + " - HomeNest" : "Property Details - HomeNest";
  }, [p]);

  async function handleDelete() {
    setConfirming(false);
    try {
      await removeProperty(p.id);
      navigate("/properties");
    } catch (err) {
      setDeleteError("Could not delete: " + err.message);
    }
  }

  return (
    <section className="section">
      <div className="container">
        <Link to="/properties" className="back-link">&larr; Back to all properties</Link>

        <div className="detail-grid">
          <div className="detail-left">
            <DataState>
              {p == null ? (
                <p>Property not found. <Link to="/properties">Go back to properties</Link></p>
              ) : (
                <>
                  <img className="big-img" src={p.image} alt={p.title} />
                  <div className="box">
                    <span className="tag">For {p.purpose}</span>
                    <button className="fav-btn" onClick={() => toggleFavorite(p.id)}>
                      {favorites.includes(p.id) ? "\u2665 Saved" : "\u2661 Save property"}
                    </button>
                    <h1>{p.title}</h1>
                    <p>{p.area}, {p.city}</p>
                    <div className="price big-price">{formatPrice(p.price, p.purpose)}</div>
                    <div className="specs">
                      <div><strong>{p.type}</strong>Type</div>
                      <div><strong>{p.beds}</strong>Bedrooms</div>
                      <div><strong>{p.baths}</strong>Bathrooms</div>
                    </div>
                    <div className="agent">
                      <span>Listed by <strong>{p.agent}</strong></span>
                      <a className="btn" href={"tel:" + p.phone}>Call {p.phone}</a>
                    </div>
                    <h3>Description</h3>
                    <p>{p.desc}</p>
                    <div className="owner-actions">
                      <Link to={`/edit/${p.id}`} className="btn">Edit</Link>
                      <button className="grey-btn" onClick={() => setConfirming(true)}>Delete</button>
                    </div>
                    {deleteError && <p className="message error">{deleteError}</p>}
                  </div>
                </>
              )}
            </DataState>
          </div>

          <div className="detail-right">
            <InquiryForm title="Send inquiry to agent" msgPlaceholder="I am interested in this property" propertyId={p ? p.id : undefined} />
          </div>
        </div>
      </div>
      {confirming && p && (
        <div className="overlay">
          <div className="box dialog" role="dialog" aria-modal="true">
            <h3>Delete this property?</h3>
            <p>"{p.title}" will be removed permanently.</p>
            <div className="owner-actions">
              <button className="grey-btn" onClick={() => setConfirming(false)}>Cancel</button>
              <button className="danger-btn" onClick={handleDelete}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}