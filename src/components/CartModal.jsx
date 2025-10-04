export default function CartModal({ open, items = [], onClose, onRemove }) {
  if (!open) return null;

  const totalINR = items.reduce((sum, p) => sum + Math.round(p.price * 83), 0);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-head">
          <div className="flex items-center gap-2">
            <h2 className="modal-title text-lg">Your Cart</h2>
            <span className="badge">{items.length}</span>
          </div>
          <button className="btn" onClick={onClose}>Close</button>
        </div>

        <div className="modal-body">
          {items.length === 0 && (
            <p className="muted">Your cart is empty. Add some items!</p>
          )}

          {items.map(p => (
            <div key={p.id} className="modal-row">
              <img src={p.image} alt={p.title} />
              <div>
                <div className="font-semibold">{p.title}</div>
                <div className="muted mono">₹{Math.round(p.price * 83)}</div>
              </div>
              <button className="btn btn-danger" onClick={() => onRemove(p.id)}>
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="modal-head">
          <div className="font-extrabold">Total</div>
          <div className="mono">₹{totalINR}</div>
        </div>
      </div>
    </div>
  );
}
