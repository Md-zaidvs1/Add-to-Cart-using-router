import { Routes, Route, Link } from "react-router-dom";
import { useState } from "react";
import Products from "./Pages/Products";
import Cart from "./Pages/Cart";

function App() {
  const [cart, setCart] = useState([]); // VERY IMPORTANT

  return (
    <>
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          
          <h1 className="text-2xl font-bold text-gray-800 tracking-wide">
            Shop<span className="text-blue-600">Cart</span>
          </h1>

          <div className="flex items-center gap-6">
            <Link to="/" className="text-gray-600 hover:text-blue-600 font-medium">
              Products
            </Link>

            <Link to="/cart" className="relative text-gray-600 hover:text-blue-600 font-medium">
              Cart
              <span className="absolute -top-2 -right-4 bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full">
                {cart.length}
              </span>
            </Link>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Products cart={cart} setCart={setCart} />} />
        <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
      </Routes>
    </>
  );
}

export default App;
