import PropertyCard from "./PropertyCard.jsx";

export default function PropertyList({ list }) {
  if (list.length === 0) {
    return <p>No properties found. Try different search values.</p>;
  }
  return (
    <div className="cards">
      {list.map((p) => (
        <PropertyCard key={p.id} property={p} />
      ))}
    </div>
  );
}
