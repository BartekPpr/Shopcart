import "./App.css";
import { Navbar } from "./components/Navbar";
import { Routes, Route } from "react-router";
import { Home } from "./pages/Home";
import { Cart } from "./pages/Cart";
import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <>
      <CartProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="Cart" element={<Cart />} />
        </Routes>
      </CartProvider>
    </>
  );
}

export default App;
