import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const localData = localStorage.getItem("ray_cart");
    return localData ? JSON.parse(localData) : [];
  });

  useEffect(() => {
    localStorage.setItem("ray_cart", JSON.stringify(cart));
  }, [cart]);

  // Add item or increment quantity if it exists
  const addToCart = (product, quantity = 1, size = "M") => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(
        (item) => item.id === product.id && item.size === size,
      );

      if (existingIndex > -1) {
        const updatedCart = [...prevCart];
        updatedCart[existingIndex].quantity += quantity;
        return updatedCart;
      }

      return [...prevCart, { ...product, quantity, size }];
    });
  };

  // Remove item from cart
  const removeFromCart = (id, size) => {
    setCart((prevCart) =>
      prevCart.filter((item) => !(item.id === id && item.size === size)),
    );
  };

  // Update quantity directly
  const updateQuantity = (id, size, delta) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id === id && item.size === size) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean),
    );
  };

  // Clear entire cart
  const clearCart = () => setCart([]);

  // Total item count across quantities
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  // Helper to parse price strings like "₦28,000" into numeric values
  const getSubtotal = () => {
    return cart.reduce((sum, item) => {
      const rawPrice = Number(item.price.replace(/[^0-9.-]+/g, ""));
      return sum + rawPrice * item.quantity;
    }, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        getSubtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
