import { createContext, useCallback, useContext, useEffect, useState } from "react";
import * as api from "../api.js";

// One shared "store" for the whole app: properties (from MongoDB) + favorites.
const AppContext = createContext(null);

function loadFavorites() {
  try {
    const saved = localStorage.getItem("homenest_favorites_v2");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function AppProvider({ children }) {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [favorites, setFavorites] = useState(loadFavorites);

  // small message shown at the bottom of the screen for 3 seconds
  const [toast, setToast] = useState("");
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  // load all properties from the API
  const refresh = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setProperties(await api.getProperties());
    } catch (err) {
      setError("Could not load properties. Is the server running? (" + err.message + ")");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  useEffect(() => {
    localStorage.setItem("homenest_favorites_v2", JSON.stringify(favorites));
  }, [favorites]);

  // CREATE
  async function addProperty(data) {
    const created = await api.createProperty(data);
    setProperties((prev) => [created, ...prev]);
    setToast("Property posted");
    return created;
  }

  // UPDATE
  async function editProperty(id, data) {
    const updated = await api.updateProperty(id, data);
    setProperties((prev) => prev.map((p) => (p.id === id ? updated : p)));
    setToast("Property updated");
    return updated;
  }

  // DELETE
  async function removeProperty(id) {
    await api.deleteProperty(id);
    setProperties((prev) => prev.filter((p) => p.id !== id));
    setFavorites((prev) => prev.filter((x) => x !== id));
    setToast("Property deleted");
  }

  function toggleFavorite(id) {
    setToast(favorites.includes(id) ? "Removed from saved" : "Added to saved");
    setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  const value = {
    properties, loading, error, refresh,
    favorites, toggleFavorite,
    addProperty, editProperty, removeProperty,
  };
  return (
    <AppContext.Provider value={value}>
      {children}
      {toast && <div className="toast" role="status">{toast}</div>}
    </AppContext.Provider>
  );
}

// custom hook so components can write: const { properties } = useApp();
export function useApp() {
  return useContext(AppContext);
}