// components/hero/HeroEcom.tsx
"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function HeroEcom() {
  return (
    <section className="bg-gradient-to-br from-white to-gray-50 py-20">
      <div className="container mx-auto px-4 grid gap-8 lg:grid-cols-2 items-center">
        <div>
          <p className="inline-block text-sm bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full">New</p>
          <h1 className="mt-6 text-4xl sm:text-5xl font-extrabold tracking-tight">
            Build & sell <span className="text-indigo-600">products</span> people love
          </h1>
          <p className="mt-4 text-gray-600 max-w-xl">
            Fast, conversion-focused e-commerce templates + a polished storefront that converts visitors into customers.
            Deploy to Vercel in minutes and connect Stripe for payments.
          </p>

          <div className="mt-6 flex gap-3">
            <Link href="/products" className="inline-block btn btn-primary">Shop products</Link>
            <Link href="/pricing" className="inline-block btn btn-ghost">Start free</Link>
          </div>

          <div className="mt-6 text-sm text-gray-500">Secure checkout • 30-day returns • Live support</div>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="rounded-2xl overflow-hidden shadow-lg border">
            <Image
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop"
              alt="Hero product"
              width={900}
              height={560}
              className="object-cover w-full h-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
