import { createContext, useContext, useEffect, useState } from "react";
import { apiRequest, getStorageOwner, getToken } from "./api";

const CartContext = createContext();
const storageKey = owner => `ray_cart:${owner}`;

function readCart(owner) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey(owner)) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [authRevision, setAuthRevision] = useState(0);
  const [cartState, setCartState] = useState({ owner: getStorageOwner(), items: [] });
  const [readyOwner, setReadyOwner] = useState(null);
  const owner = getStorageOwner();
  const token = getToken();
  const cart = cartState.owner === owner ? cartState.items : [];

  useEffect(() => {
    const onAuthChange = event => {
      if (event.type === "storage" && !["ray_token", "ray_user"].includes(event.key)) return;
      setAuthRevision(value => value + 1);
    };
    window.addEventListener("ray-auth-change", onAuthChange);
    window.addEventListener("storage", onAuthChange);
    return () => {
      window.removeEventListener("ray-auth-change", onAuthChange);
      window.removeEventListener("storage", onAuthChange);
    };
  }, []);

  useEffect(() => {
    let active = true;
    const cached = readCart(owner);
    setCartState({ owner, items: cached });
    setReadyOwner(null);

    if (!token) {
      setReadyOwner(owner);
      return () => { active = false; };
    }

    apiRequest("/cart", { token })
      .then(({ cart: remoteCart }) => {
        if (!Array.isArray(remoteCart)) throw new Error("Invalid cart response.");
        const cachedByKey = new Map(cached.map(item => [`${item.id}-${item.size}`, item]));
        const items = remoteCart.map(item => {
          const cachedItem = cachedByKey.get(`${item.id}-${item.size}`);
          return { ...cachedItem, ...item, image: item.image || cachedItem?.image };
        });
        if (!active) return;
        setCartState({ owner, items });
        localStorage.setItem(storageKey(owner), JSON.stringify(items));
        setReadyOwner(owner);
      })
      .catch(() => {
        // Keep cached items visible, but never upload them unless the account read succeeded.
      });

    return () => { active = false; };
  }, [owner, token, authRevision]);

  useEffect(() => {
    if (cartState.owner !== owner) return;
    localStorage.setItem(storageKey(owner), JSON.stringify(cartState.items));
    if (!token || readyOwner !== owner) return;
    apiRequest("/cart", {
      token,
      method: "PUT",
      body: JSON.stringify({ items: cartState.items }),
    }).catch(() => {});
  }, [cartState, owner, token, readyOwner]);

  const updateCart = updater => setCartState(current => ({
    owner,
    items: updater(current.owner === owner ? current.items : []),
  }));

  const addToCart = (product, quantity = 1, size = "M") => updateCart(items => {
    const index = items.findIndex(item => item.id === product.id && item.size === size);
    if (index < 0) return [...items, { ...product, quantity, size }];
    return items.map((item, i) => i === index ? { ...item, quantity: item.quantity + quantity } : item);
  });

  const removeFromCart = (id, size) => updateCart(items => items.filter(item => !(item.id === id && item.size === size)));
  const updateQuantity = (id, size, delta) => updateCart(items => items
    .map(item => item.id === id && item.size === size ? { ...item, quantity: item.quantity + delta } : item)
    .filter(item => item.quantity > 0));
  const clearCart = () => updateCart(() => []);
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  const getSubtotal = () => cart.reduce((sum, item) => {
    const rawPrice = Number(String(item.price ?? "0").replace(/[^0-9.-]+/g, ""));
    return sum + rawPrice * item.quantity;
  }, 0);

  return <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, totalItems, getSubtotal }}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
}
