import { useEffect, useState } from "react";

export default function Products({ onAddToCart }) {
  const [data, setData] = useState([]);
  const [busy, setBusy] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        setBusy(true);
        const res = await fetch("https://fakestoreapi.com/products");
        if (!res.ok) throw new Error(`API failed ${res.status}`);
        const json = await res.json();
        if (alive) setData(json);
      } catch (e) {
        setErr(e?.message || "Failed to load products");
      } finally {
        if (alive) setBusy(false);
      }
    })();
    return () => { alive = false; };
  }, []);

  if (busy) return <p className="muted">Loading products…</p>;
  if (err) return <p className="muted">Error: {err}</p>;

  return (
    <div className="grid-1-2-3-4 grid gap-4">
      {data.map(p => (
        <article key={p.id} className="card">
          <img className="card-img" src={p.image} alt={p.title} loading="lazy" />
          <div className="card-body">
            <h3 className="card-title line-clamp-2">{p.title}</h3>
            <div className="flex items-center justify-between">
              <div className="card-price">₹{Math.round(p.price * 83)}</div>
              <button className="btn" onClick={() => onAddToCart(p)}>Add to cart</button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
