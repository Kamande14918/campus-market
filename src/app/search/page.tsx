// app/search/page.tsx
import { prisma } from "@/lib/prisma";
import Link from "next/link";

type Props = { searchParams: { q?: string } };

export default async function SearchPage({ searchParams }: Props) {
  const q = (searchParams.q ?? "").trim();
  const products = q
    ? await prisma.product.findMany({
        where: {
          OR: [
            { name: { contains: q, mode: "insensitive" } },
            { description: { contains: q, mode: "insensitive" } },
          ],
        },
        take: 50,
      })
    : [];

  return (
    <div className="container py-8">
      <h1 className="text-2xl font-bold mb-4">Search results for “{q}”</h1>
      {!q ? (
        <p className="text-gray-600">Type in the search box to find products.</p>
      ) : products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <Link key={p.id} href={`/products/${p.id}`} className="card p-4">
              <div className="font-semibold">{p.name}</div>
              <div className="text-sm text-gray-600">{p.description?.slice(0, 80)}</div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
