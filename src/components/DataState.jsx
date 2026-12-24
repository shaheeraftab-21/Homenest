import { useApp } from "../context/AppContext.jsx";

// Shows "Loading..." or an error message, otherwise shows its children
export default function DataState({ children }) {
  const { loading, error, refresh } = useApp();

  if (loading) return <p className="message">Loading properties...</p>;
  if (error) {
    return (
      <div>
        <p className="message error">{error}</p>
        <br />
        <button onClick={refresh}>Try again</button>
      </div>
    );
  }
  return children;
}
