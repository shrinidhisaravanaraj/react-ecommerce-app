import { createContext, useContext, useState, useEffect } from "react";
import { toast } from "react-hot-toast"; // ← import toast here

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // ✅ Add to Cart
  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
    toast.success("Added to cart 🛒");
  };

  // ❌ Remove from Cart
  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
    toast.error("Removed from cart ❌");
  };

  // 🧹 Clear Cart
  const clearCart = () => {
    setCart([]);
    toast("Cart cleared 🧺", { icon: "🧺" });
  };

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}
