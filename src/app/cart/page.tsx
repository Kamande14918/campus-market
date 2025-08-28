// No changes needed for this file, it already uses "@/lib/store/cart".
// app/cart/page.tsx
"use client";
import { useRouter } from "next/navigation";
import { useCart } from "../../../lib/store/cart";
import { useState } from "react";

export default function CartPage() {
  const items = useCart((s) => s.items);
  const total = useCart((s) => s.total)();
  const clear = useCart((s) => s.clear);
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const checkout = async () => {
    setLoading(true);
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items }),
    });
    const data = await res.json();
    if (data.url) {
      // redirect to stripe checkout
      window.location.href = data.url;
    } else {
      setLoading(false);
      alert("Checkout failed");
    }
  };

  return (
    <section>
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      <div className="space-y-4">
        {items.map((it) => (
          <div key={it.id} className="flex justify-between items-center border rounded p-3 bg-white">
            <div>
              <div className="font-semibold">{it.name}</div>
              <div className="text-sm">Qty: {it.qty}</div>
            </div>
            <div>${((it.price * it.qty) / 100).toFixed(2)}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex justify-between items-center">
        <div className="text-lg font-bold">Total: ${(total / 100).toFixed(2)}</div>
        <div className="flex gap-3">
          <button className="px-3 py-1 border rounded" onClick={() => clear()}>
            Clear
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={checkout} disabled={loading}>
            {loading ? "Redirecting..." : "Checkout"}
          </button>
        </div>
      </div>
    </section>
  );
}
