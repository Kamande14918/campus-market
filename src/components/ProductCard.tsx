// components/ProductCard.tsx
"use client";
import Link from "next/link";
import Image from "next/image";
import AddToCartButton from "./AddToCartButton";

export default function ProductCard({ product }: any) {
  return (
    <div className="border rounded p-4 bg-white">
      {product.image && (
        <Image src={product.image} alt={product.name} width={400} height={250} />
      )}
      <h3 className="font-semibold mt-2">{product.name}</h3>
      <p className="text-sm mt-1">{product.description}</p>
      <div className="flex items-center justify-between mt-3">
        <span className="font-bold">${(product.price / 100).toFixed(2)}</span>
        <div className="flex gap-2">
          <Link href={`/products/${product.id}`} className="px-3 py-1 border rounded">
            View
          </Link>
          <AddToCartButton product={product} />
        </div>
      </div>
    </div>
  );
}
