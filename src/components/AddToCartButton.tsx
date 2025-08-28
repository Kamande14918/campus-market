// components/ProductCard.tsx// components/AddToCartButton.tsx
"use client";
import { useState } from "react";
import { useCart } from "../../lib/store/cart";

export default function AddToCartButton({ product }: any) {
  const add = useCart((s) => s.add);
  const [loading, setLoading] = useState(false);

  const onAdd = () => {
    setLoading(true);
    add({ id: product.id, name: product.name, price: product.price, qty: 1 });
    setTimeout(() => setLoading(false), 300);
  };

  return (
    <button onClick={onAdd} disabled={loading} className="px-3 py-1 border rounded">
      {loading ? "Adding..." : "Add"}
    </button>
  );
}
