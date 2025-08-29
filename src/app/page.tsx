// app/page.tsx
import { prisma } from "@/lib/prisma";
import HeroEcom from "@/components/hero/HeroEcom";
import Categories from "@/components/categories/Categories";
import FeaturedProducts from "@/components/featured/FeaturedProducts";
// import ProductGrid from "@/components/products/ProductGrid";
import NewsletterCta from "@/components/marketing/NewsLetterCta";
// import Testimonials from "@/components/marketing/Testimonials";

export const revalidate = 60; // ISR: refresh homepage every 60s

export default async function HomePage() {
  // --- Fetch featured products for the homepage ---
  const featured = await prisma.product.findMany({
    where: { featured: true }, // 'featured' is a boolean field in Product model
    take: 6,
  });

  // --- Fetch the most recent products (for future use) ---
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
    take: 12,
  });

  // --- Get unique product categories for category navigation ---
  const rawCats = await prisma.product.findMany({
    select: { category: true },
    where: { category: { not: null } },
  });
  const categories = Array.from(
    new Set(
      rawCats
        .map(c => c.category?.trim())
        .filter((cat): cat is string => typeof cat === "string" && cat.length > 0)
    )
  );

  // --- Render homepage sections with new features ---
  return (
    <div>
      {/* Hero section: visually engaging intro with CTA */}
      <HeroEcom />
      <div className="container mx-auto px-4">
        {/* Category navigation: lets users shop by category */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Shop by category</h2>
          <Categories categories={categories} />
        </section>

        {/* Featured products: highlight top picks */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Featured products</h2>
          {featured.length > 0 ? (
            <FeaturedProducts products={featured} />
          ) : (
            <div className="mt-4 text-gray-500">No featured products yet. Check back soon!</div>
          )}
        </section>

        {/* New & trending: placeholder for latest products grid */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">New & trending</h2>
          {/* <ProductGrid products={products} /> */}
        </section>

        {/* Testimonials: placeholder for customer reviews */}
        <section className="mt-12">
          {/* <Testimonials /> */}
        </section>

        {/* Newsletter signup: grow your audience */}
        <section className="mt-12">
          <NewsletterCta />
        </section>
      </div>
    </div>
  );
}
