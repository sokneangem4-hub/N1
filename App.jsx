import { useState } from "react";
import { Routes, Route } from "react-router";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Menu from "./pages/Menu.jsx";
import FoodDetail from "./pages/FoodDetail.jsx";
import Cart from "./pages/Cart.jsx";
import NotFound from "./pages/NotFound.jsx";
import "./App.css";
export default function App() {
  const [cart, setCart] = useState([]);

  function addToCart(item) {
    setCart((current) =>
      current.some((c) => c.id === item.id)
        ? current.map((c) => (c.id === item.id ? { ...c, qty: c.qty + 1 } : c))
        : [...current, { ...item, qty: 1 }],
    );
  }

  function changeQty(id, amount) {
    setCart((current) =>
      current
        .map((c) => (c.id === id ? { ...c, qty: c.qty + amount } : c))
        .filter((c) => c.qty > 0),
    );
  }

  function removeItem(id) {
    setCart((current) => current.filter((c) => c.id !== id));
  }

  const count = cart.reduce((sum, c) => sum + c.qty, 0);

  return (
    <>
      <Navbar count={count} />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu onAdd={addToCart} />} />
          <Route path="/menu/:id" element={<FoodDetail onAdd={addToCart} />} />
          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                onChangeQty={changeQty}
                onRemove={removeItem}
                onClear={() => setCart([])}
              />
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}
