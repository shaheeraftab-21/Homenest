// All requests to the backend are here.
// In development, Vite proxies /api to http://localhost:5000 (see vite.config.js).
// In production set VITE_API_URL to the deployed backend URL.
const API = import.meta.env.VITE_API_URL || "";

async function request(path, options = {}) {
  const res = await fetch(API + path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error((data && data.message) || "Request failed");
  }
  return data;
}

export const getProperties = () => request("/api/properties");
export const createProperty = (body) => request("/api/properties", { method: "POST", body: JSON.stringify(body) });
export const updateProperty = (id, body) => request(`/api/properties/${id}`, { method: "PUT", body: JSON.stringify(body) });
export const deleteProperty = (id) => request(`/api/properties/${id}`, { method: "DELETE" });
export const sendInquiry = (body) => request("/api/inquiries", { method: "POST", body: JSON.stringify(body) });
