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

  return (
    <main style={{ padding: 32, fontFamily: "sans-serif" }}>
      <h1>通貨コンバーター</h1>
      <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
        <label>基準<select value={base} onChange={e => setBase(e.target.value)}>{opts}</select></label>
        <label>変換元<select value={from} onChange={e => setFrom(e.target.value)}>{opts}</select></label>
        <label>変換先<select value={to} onChange={e => setTo(e.target.value)}>{opts}</select></label>
      </div>
      <div style={{ marginTop: 16 }}>
        <label>金額：
          <input type="number" value={amount} onChange={e => setAmount(Number(e.target.value))} style={{ marginLeft: 8 }} />
        </label>
      </div>
      <p style={{ marginTop: 16 }}>
        結果：{converted.toLocaleString(undefined, { maximumFractionDigits: 4 })} {to}
      </p>
    </main>
  );
}
