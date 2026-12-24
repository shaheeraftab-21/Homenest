import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import PropertyList from "../components/PropertyList.jsx";
import InquiryForm from "../components/InquiryForm.jsx";
import DataState from "../components/DataState.jsx";

export default function Home() {
  const { properties } = useApp();
  const [place, setPlace] = useState("");
  const [type, setType] = useState("");
  const navigate = useNavigate();
  // unique city names taken from the database listings
  const cities = [...new Set(properties.map((p) => p.city))];

  // Hero search -> opens the properties page with the search values
  function goSearch(e) {
    e.preventDefault();
    const q = new URLSearchParams({ place, type }).toString();
    navigate("/properties?" + q);
  }

  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>Find a home that fits your life.</h1>
          <p>Buy, sell and rent houses and flats with HomeNest.</p>
          <form className="search-bar" onSubmit={goSearch}>
            <div>
              <label htmlFor="heroPlace">Location</label>
              <input type="text" id="heroPlace" value={place} onChange={(e) => setPlace(e.target.value)} placeholder="City or area, e.g. Lahore" />
            </div>
            <div>
              <label htmlFor="heroType">Property type</label>
              <select id="heroType" value={type} onChange={(e) => setType(e.target.value)}>
                <option value="">All</option>
                <option value="House">House</option>
                <option value="Flat">Flat</option>
              </select>
            </div>
            <button type="submit">Search</button>
          </form>
        </div>
      </section>

      {cities.length > 0 && (
        <section className="section">
          <div className="container">
            <h2>Browse by city</h2>
            <div className="cities">
              {cities.map((city) => {
                const count = properties.filter((p) => p.city === city).length;
                return (
                  <Link key={city} to={"/properties?" + new URLSearchParams({ place: city })}>
                    <strong>{city}</strong>
                    <span>{count} {count === 1 ? "property" : "properties"}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <h2>Featured properties</h2>
          <DataState>
            <PropertyList list={properties.slice(0, 3)} />
          </DataState>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>How it works</h2>
          <div className="steps">
            <div className="box"><h3>1. Search</h3><p>Use the search box to find properties by location and type.</p></div>
            <div className="box"><h3>2. Connect</h3><p>View the details and send an inquiry to the agent.</p></div>
            <div className="box"><h3>3. Buy or sell</h3><p>Visit the property, or post your own property for free.</p></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Contact us</h2>
          <InquiryForm msgPlaceholder="I am interested in a property..." />
        </div>
      </section>
    </>
  );
}