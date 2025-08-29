// components/products/ProductCard.tsx
"use client";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "../../lib/store/cart";
export default function ProductCard({ product } : { product: any }) {
  const add = useCart(s => s.add);

  return (
    <div className="card p-4 bg-white">
      {product.image ? (
        <div className="w-full h-48 relative rounded overflow-hidden bg-gray-100">
          <Image src={product.image} alt={product.name} fill style={{ objectFit: "cover" }} />
        </div>
      ) : (
        <div className="w-full h-48 bg-gray-100 rounded" />
      )}
      <div className="mt-3">
        <Link href={`/products/${product.id}`} className="font-semibold hover:underline">{product.name}</Link>
        <div className="text-sm text-gray-600 mt-1">{product.description ? product.description.slice(0, 80) : ""}</div>
        <div className="mt-3 flex items-center justify-between">
          <div className="text-lg font-bold">${(product.price / 100).toFixed(2)}</div>
          <div className="flex items-center gap-2">
            <button
              className="px-3 py-1 border rounded text-sm"
              onClick={() => add({ id: product.id, name: product.name, price: product.price, qty: 1 })}
            >
              Add
            </button>
            <Link href={`/products/${product.id}`} className="px-3 py-1 border rounded text-sm">View</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
