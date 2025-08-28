// app/products/[id]/page.tsx
import { prisma } from "../../../../lib/prisma";
import Image from "next/image";
import AddToCartButton from "@/components/AddToCartButton";

type Props = { params: { id: string } };

export const revalidate = 60;

export default async function ProductPage({ params }: Props) {
  const product = await prisma.product.findUnique({ where: { id: params.id } });
  if (!product) return <p>Product not found</p>;

  return (
    <article>
      <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
      {product.image && (
        <Image src={product.image} width={800} height={500} alt={product.name} />
      )}
      <p className="mt-4">{product.description}</p>
      <p className="mt-2 font-semibold">Price: ${(product.price / 100).toFixed(2)}</p>

      {/* client component for adding to cart */}
      <div className="mt-4">
        <AddToCartButton product={product} />
      </div>
    </article>
  );
}
