import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const LikesContext = createContext(null);

export function LikesProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const raw = typeof window !== "undefined" ? window.localStorage.getItem("kstore_likes") : null;
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem("kstore_likes", JSON.stringify(items));
    } catch {}
  }, [items]);

  const addLike = (product) => {
    setItems((prev) => (prev.some((p) => p.id === product.id) ? prev : [...prev, product]));
  };

  const removeLike = (id) => setItems((prev) => prev.filter((p) => p.id !== id));

  const toggleLike = (product) => {
    setItems((prev) => (prev.some((p) => p.id === product.id) ? prev.filter((p) => p.id !== product.id) : [...prev, product]));
  };

  const isLiked = (id) => items.some((p) => p.id === id);

  const value = useMemo(() => ({ items, addLike, removeLike, toggleLike, isLiked }), [items]);

  return <LikesContext.Provider value={value}>{children}</LikesContext.Provider>;
}

export function useLikes() {
  const ctx = useContext(LikesContext);
  if (!ctx) throw new Error("useLikes must be used within a LikesProvider");
  return ctx;
}


