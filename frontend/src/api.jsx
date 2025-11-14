const BASE = "http://127.0.0.1:8000/api";

export async function getSymbols() {
  const r = await fetch(`${BASE}/symbols`, { cache: "no-store" });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
}

export async function getRates(base) {
  const r = await fetch(`${BASE}/rates?base=${encodeURIComponent(base)}`, { cache: "no-store" });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
}
