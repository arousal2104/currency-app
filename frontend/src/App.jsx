import { useEffect, useMemo, useState } from "react";
import { getSymbols, getRates } from "./api";

export default function App() {
  const [symbols, setSymbols] = useState({});
  const [rates, setRates] = useState({});
  const [base, setBase] = useState("JPY");
  const [from, setFrom] = useState("JPY");
  const [to, setTo] = useState("USD");
  const [amount, setAmount] = useState(100);

  useEffect(() => { getSymbols().then(d => setSymbols(d.symbols)); }, []);
  useEffect(() => { getRates(base).then(d => setRates(d.rates)); setFrom(base); }, [base]);

  const converted = useMemo(() => {
    if (!rates[from] || !rates[to]) return 0;
    const inBase = from === base ? amount : amount / rates[from];
    return inBase * rates[to];
  }, [amount, from, to, rates, base]);

  const opts = Object.entries(symbols).map(([code, { description }]) =>
    <option key={code} value={code}>{`${code} — ${description}`}</option>
  );

  // ---- Inline style presets ----
  const styles = {
    main: {
      padding: 32,
      fontFamily: "sans-serif",
      background: "#f2f4f8",
      width: "100vw",
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    },
    card: {
      background: "#fff",
      padding: 24,
      borderRadius: 12,
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      width: "100%",
      maxWidth: 480
    },
    h1: { marginBottom: 20, textAlign: "center", fontSize: 24 },
    row: { display: "flex", flexDirection: "column", gap: 12, marginTop: 12 },
    label: { display: "flex", flexDirection: "column", fontSize: 14 },
    select: {
      marginTop: 6,
      padding: "8px 10px",
      borderRadius: 6,
      border: "1px solid #ccc",
      fontSize: 14
    },
    input: {
      marginTop: 6,
      padding: "8px 10px",
      borderRadius: 6,
      border: "1px solid #ccc",
      fontSize: 14
    },
    result: {
      marginTop: 24,
      background: "#eef3ff",
      padding: 16,
      borderRadius: 8,
      fontSize: 18,
      fontWeight: "bold",
      textAlign: "center",
      border: "1px solid #d0dbff"
    }
  };

  return (
    <main style={styles.main}>
      <div style={styles.card}>
        <h1 style={styles.h1}>通貨コンバーター</h1>

        <div style={styles.row}>
          <label style={styles.label}>
            基準通貨
            <select value={base} onChange={e => setBase(e.target.value)} style={styles.select}>
              {opts}
            </select>
          </label>

          <label style={styles.label}>
            変換元
            <select value={from} onChange={e => setFrom(e.target.value)} style={styles.select}>
              {opts}
            </select>
          </label>

          <label style={styles.label}>
            変換先
            <select value={to} onChange={e => setTo(e.target.value)} style={styles.select}>
              {opts}
            </select>
          </label>
        </div>

        <div style={{ marginTop: 20 }}>
          <label style={styles.label}>
            金額
            <input
              type="number"
              value={amount}
              onChange={e => setAmount(Number(e.target.value))}
              style={styles.input}
            />
          </label>
        </div>

        <div style={styles.result}>
          結果：{converted.toLocaleString(undefined, { maximumFractionDigits: 4 })} {to}
        </div>
      </div>
    </main>
  );
}
