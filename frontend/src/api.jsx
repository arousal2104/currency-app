// src/api.js
const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000"; // ローカル fallback

export async function getSymbols() {
  const res = await fetch(`${API_BASE}/api/symbols`);
  if (!res.ok) {
    console.error("getSymbols error", res.status, res.statusText);
    throw new Error("getSymbols failed");
  }
  return res.json();
}

export async function getRates(base) {
  const res = await fetch(`${API_BASE}/api/rates?base=${base}`);
  if (!res.ok) {
    console.error("getRates error", res.status, res.statusText);
    throw new Error("getRates failed");
  }
  return res.json();
}
