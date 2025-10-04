export default function Navbar({ count = 0, onOpenCart }) {
  return (
    <div className="flex items-center gap-3">
      <button className="btn" onClick={onOpenCart}>
        Cart
        <span className="badge">{count}</span>
      </button>
      <a
        className="btn"
        href="https://fakestoreapi.com/"
        target="_blank"
        rel="noreferrer"
        title="Fake Store API"
      >
        API
      </a>
    </div>
  );
}
