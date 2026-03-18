import { useState } from "react";
import Product from "./product";
import ProductCard from "./components/productCard";
function App() {
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);

  
  const filteredProduct =
    category === "All"
      ? Product
      : Product.filter((item) => item.category === category);

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div>
      <h2>Product List</h2>

    
      <h3>Cart Items: {totalItems}</h3>

      <button onClick={() => setCategory("All")}>All</button>
      <button onClick={() => setCategory("Electronics")}>Electronics</button>
      <button onClick={() => setCategory("Clothing")}>Clothing</button>
      <button onClick={() => setCategory("beauty")}>Beauty</button>

      <hr />

  
      {filteredProduct.map((item) => (
        <ProductCard
          key={item.id}
          Product={item}
          cart={cart}
          setCart={setCart}
        />
      ))}
    </div>
  );
}

export default App;