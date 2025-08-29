import ProductCard from "../ProductCard";

interface Product {
  id: string | number;
  // Add other product properties as needed, e.g. name, price, image, etc.
}

export default function FeaturedProducts({ products } : { products: Product[] }) {
  if (!products || products.length === 0) {
    return <div className="mt-4 text-sm text-gray-500">No featured products</div>;
  }

  return (
    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map(p => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}
