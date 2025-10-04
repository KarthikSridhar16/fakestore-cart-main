import { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Products from "./components/Products.jsx";
import CartModal from "./components/CartModal.jsx";

export default function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  function handleAddToCart(item) {
    const exists = cart.some(p => p.id === item.id);
    if (exists) {
      alert("Item already added to the cart");
      return;
    }
    setCart(prev => [...prev, item]);
  }

  function handleRemoveFromCart(id) {
    setCart(prev => prev.filter(p => p.id !== id));
  }

  return (
    <div>
      <header className="header">
        <div className="v-container flex items-center justify-between py-3">
          <h1 className="text-xl font-extrabold tracking-tight">FakeStore Cart</h1>
          <Navbar
            count={cart.length}
            onOpenCart={() => setIsCartOpen(true)}
          />
        </div>
      </header>

      <main className="v-container py-6">
        <Products onAddToCart={handleAddToCart} />
      </main>

      <CartModal
        open={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onRemove={handleRemoveFromCart}
      />
    </div>
  );
}
