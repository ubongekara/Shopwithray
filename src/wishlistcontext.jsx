import React, { createContext, useContext, useEffect, useState } from "react";
import { apiRequest, getStorageOwner, getToken } from "./api";

const WishlistContext = createContext();
const storageKey = owner => `ray_wishlist:${owner}`;

function readWishlist(owner) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey(owner)) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export const WishlistProvider = ({ children }) => {
  const [authRevision, setAuthRevision] = useState(0);
  const [wishlistState, setWishlistState] = useState({ owner: getStorageOwner(), items: [] });
  const [readyOwner, setReadyOwner] = useState(null);
  const owner = getStorageOwner();
  const token = getToken();
  const wishlist = wishlistState.owner === owner ? wishlistState.items : [];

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
    const cached = readWishlist(owner);
    setWishlistState({ owner, items: cached });
    setReadyOwner(null);

    if (!token) {
      setReadyOwner(owner);
      return () => { active = false; };
    }

    apiRequest("/wishlist", { token })
      .then(({ wishlist: remoteWishlist }) => {
        if (!Array.isArray(remoteWishlist)) throw new Error("Invalid wishlist response.");
        const cachedById = new Map(cached.map(item => [item.id, item]));
        const items = remoteWishlist.map(item => {
          const cachedItem = cachedById.get(item.id);
          return { ...cachedItem, ...item, image: item.image || cachedItem?.image };
        });
        if (!active) return;
        setWishlistState({ owner, items });
        localStorage.setItem(storageKey(owner), JSON.stringify(items));
        setReadyOwner(owner);
      })
      .catch(() => {
        // Keep cached items visible, but never upload them unless the account read succeeded.
      });

    return () => { active = false; };
  }, [owner, token, authRevision]);

  useEffect(() => {
    if (wishlistState.owner !== owner) return;
    localStorage.setItem(storageKey(owner), JSON.stringify(wishlistState.items));
    if (!token || readyOwner !== owner) return;
    apiRequest("/wishlist", {
      token,
      method: "PUT",
      body: JSON.stringify({ products: wishlistState.items }),
    }).catch(() => {});
  }, [wishlistState, owner, token, readyOwner]);

  const toggleWishlist = product => setWishlistState(current => {
    const items = current.owner === owner ? current.items : [];
    const exists = items.some(item => item?.id === product.id);
    return { owner, items: exists ? items.filter(item => item?.id !== product.id) : [...items, product] };
  });

  const isInWishlist = productId => wishlist.some(item => item?.id === productId);

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
