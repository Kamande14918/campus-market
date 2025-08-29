// components/categories/Categories.tsx
import Link from "next/link";

export default function Categories({ categories } : { categories: string[] }) {
  if (!categories || categories.length === 0) {
    return <div className="mt-4 text-sm text-gray-600">No categories yet</div>;
  }

  return (
    <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
      {categories.map((c) => (
        <Link
          key={c}
          href={`/products?category=${encodeURIComponent(c)}`}
          className="p-4 border rounded-lg flex items-center justify-center hover:shadow-md transition"
        >
          <div className="text-center">
            <div className="text-sm font-semibold">{c}</div>
            <div className="text-xs text-gray-500 mt-1">Shop</div>
          </div>
        </Link>
      ))}
    </div>
  );
}
