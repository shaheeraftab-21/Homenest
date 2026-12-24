import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import PropertyList from "../components/PropertyList.jsx";
import DataState from "../components/DataState.jsx";

export default function Properties() {
  const { properties, loading } = useApp();
  const [searchParams] = useSearchParams();

  // values shown in the filter boxes
  const [text, setText] = useState(searchParams.get("place") || "");
  const [type, setType] = useState(searchParams.get("type") || "");
  const [purpose, setPurpose] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("");

  // values actually applied (changes when Search is clicked)
  const [applied, setApplied] = useState({
    text: searchParams.get("place") || "",
    type: searchParams.get("type") || "",
    purpose: "",
    maxPrice: "",
  });

  function applyFilters() {
    setApplied({ text, type, purpose, maxPrice });
  }

  function resetFilters() {
    setText(""); setType(""); setPurpose(""); setMaxPrice(""); setSort("");
    setApplied({ text: "", type: "", purpose: "", maxPrice: "" });
  }

  const result = properties.filter((p) => {
    const place = (p.title + " " + p.area + " " + p.city).toLowerCase();
    if (applied.text !== "" && !place.includes(applied.text.toLowerCase())) return false;
    if (applied.type !== "" && p.type !== applied.type) return false;
    if (applied.purpose !== "" && p.purpose !== applied.purpose) return false;
    if (applied.maxPrice !== "" && p.price > Number(applied.maxPrice)) return false;
    return true;
  });

  // sorting (copy first so we do not change the original array)
  const sorted = [...result];
  if (sort === "low") sorted.sort((a, b) => a.price - b.price);
  if (sort === "high") sorted.sort((a, b) => b.price - a.price);

  return (
    <>
      <div className="page-head">
        <div className="container">
          <h1>Buy or rent a property</h1>
          <p>Filter by area, price and type to find the right home.</p>
        </div>
      </div>
      <section className="section">
      <div className="container">
        <div className="layout">
          <div className="box sidebar">
            <h3>Filter</h3>
            <label htmlFor="fplace">Search (area, city or title)</label>
            <input type="text" id="fplace" value={text} onChange={(e) => setText(e.target.value)} placeholder="e.g. Gulberg" />

            <label htmlFor="fmax">Maximum price (PKR)</label>
            <input type="number" id="fmax" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="e.g. 20000000" />

            <label htmlFor="ftype">Type</label>
            <select id="ftype" value={type} onChange={(e) => setType(e.target.value)}>
              <option value="">All</option>
              <option value="House">House</option>
              <option value="Flat">Flat</option>
            </select>

            <label htmlFor="fpurpose">Purpose</label>
            <select id="fpurpose" value={purpose} onChange={(e) => setPurpose(e.target.value)}>
              <option value="">Buy / Rent</option>
              <option value="Sale">Buy</option>
              <option value="Rent">Rent</option>
            </select>

            <button onClick={applyFilters}>Search</button>
            <button className="grey-btn" onClick={resetFilters}>Reset</button>
          </div>

          <div className="cards-area">
            <div className="result-bar">
              <p className="message">{loading ? "" : `${result.length} properties found`}</p>
              <div>
                <label htmlFor="fsort">Sort by</label>
                <select id="fsort" value={sort} onChange={(e) => setSort(e.target.value)}>
                  <option value="">Newest first</option>
                  <option value="low">Price: low to high</option>
                  <option value="high">Price: high to low</option>
                </select>
              </div>
            </div>
            <br />
            <DataState>
              {sorted.length === 0 ? (
                <div className="empty box">
                  <h3>No properties match</h3>
                  <p>Try another area or a higher price.</p>
                  <button onClick={resetFilters}>Reset filters</button>
                </div>
              ) : (
                <PropertyList list={sorted} />
              )}
            </DataState>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}