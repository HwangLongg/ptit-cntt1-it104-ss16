import { useState } from "react";
import { products, Product } from "../components/product.data";
import Cart from "../components/Cart";
import "./App.css";

function App() {
  const [cart, setCart] = useState<Product[]>([]);
  const [showCart, setShowCart] = useState(false);

  const addToCart = (product: Product) => {
    const existing = cart.find(p => p.id === product.id);
    if (!existing) {
      setCart([...cart, { ...product, quantity: 1 }]);
      localStorage.setItem("cart", JSON.stringify([...cart, { ...product, quantity: 1 }]));
    } else {
      if (existing.quantity + 1 > product.quantity) {
        alert("Số lượng sản phẩm trong kho không đủ");
        return;
      }
      const updated = cart.map(p =>
        p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
      );
      setCart(updated);
      localStorage.setItem("cart", JSON.stringify(updated));
    }
  };

  return (
    <div className="container">
      <header>
        <h1>Danh sách sản phẩm</h1>
        <button className="cart-icon" onClick={() => setShowCart(!showCart)}>
          🛒 ({cart.length})
        </button>
      </header>

      <div className="product-grid">
        {products.map(p => (
          <div className="product-card" key={p.id}>
            <img src={p.image} alt={p.name} />
            <h3>{p.name}</h3>
            <p>{p.price.toLocaleString()} VND</p>
            <button className="add-btn" onClick={() => addToCart(p)}>
              Thêm vào giỏ hàng
            </button>
          </div>
        ))}
      </div>

      {showCart && <Cart cart={cart} />}
    </div>
  );
}

export default App;
