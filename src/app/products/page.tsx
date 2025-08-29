import { prisma } from "../../../lib/prisma";
import ProductCard from "@/components/ProductCard";
import { notFound } from "next/navigation";

export const revalidate = 60; // ISR

// Helper to get category from search params
function getCategoryFromSearchParams() {
    if (typeof window === "undefined") return null;
    const params = new URLSearchParams(window.location.search);
    return params.get("category");
}

export default async function ProductPage({ searchParams }) {
    // Next.js 13+ passes searchParams for route handlers
    const category = searchParams?.category;
    let where = {};
    if (category) {
        where = { category };
    }
    const products = await prisma.product.findMany({
        where,
        orderBy: { createdAt: "desc" },
    });

    // Optionally, show not found if no products in category
    if (category && products.length === 0) {
        return (
            <section>
                <h1 className="text-2xl font-bold mb-4">Products</h1>
                <div className="text-gray-500">No products found in this category.</div>
            </section>
        );
    }

    return (
        <section>
            <h1 className="text-2xl font-bold mb-4">{category ? `Products in "${category}"` : "Products"}</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((p) => (
                    <ProductCard
                        key={p.id}
                        product={{
                            ...p,
                            description: p.description === null ? undefined : p.description,
                            image: p.image === null ? undefined : p.image,
                        }}
                    />
                ))}
            </div>
        </section>
    );
}