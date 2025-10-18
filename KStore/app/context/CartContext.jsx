import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const raw = typeof window !== "undefined" ? window.localStorage.getItem("kstore_cart") : null;
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem("kstore_cart", JSON.stringify(items));
    } catch {}
  }, [items]);

  const addItem = (product) => {
    setItems((prev) => {
      const index = prev.findIndex(
        (p) => p.id === product.id && p.selectedColor === product.selectedColor && p.selectedSize === product.selectedSize
      );
      if (index >= 0) {
        const copy = [...prev];
        copy[index] = { ...copy[index], quantity: copy[index].quantity + (product.quantity || 1) };
        return copy;
      }
      return [...prev, { ...product, quantity: product.quantity || 1 }];
    });
  };

  const removeItem = (id, selectedColor, selectedSize) => {
    setItems((prev) => prev.filter((p) => !(p.id === id && p.selectedColor === selectedColor && p.selectedSize === selectedSize)));
  };

  const updateQuantity = (id, selectedColor, selectedSize, quantity) => {
    setItems((prev) =>
      prev.map((p) =>
        p.id === id && p.selectedColor === selectedColor && p.selectedSize === selectedSize ? { ...p, quantity: Math.max(1, quantity) } : p
      )
    );
  };

  const clear = () => setItems([]);

  const subtotal = useMemo(() => items.reduce((sum, i) => sum + i.price * i.quantity, 0), [items]);

  const value = useMemo(
    () => ({ items, addItem, removeItem, updateQuantity, clear, subtotal }),
    [items, subtotal]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}


