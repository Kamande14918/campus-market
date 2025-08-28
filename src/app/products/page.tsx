import { prisma } from "../../../lib/prisma";
import ProductCard from "@/components/ProductCard";

export const revalidate = 60; // ISR

export default async function ProductPage(){
    const products = await prisma.product.findMany({ orderBy: {createdAt: "desc"}});

    return(
        <section>
            <h1 className="text-2xl font-bold mb-4">Products</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((p) =>(
                    <ProductCard key={p.id} product={p} />
                ))}
            </div>
        </section>
    )
}