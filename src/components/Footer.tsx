"use client"
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t mt-12">
      <div className="container py-10 grid gap-8 sm:grid-cols-3">
        <div>
          <div className="font-bold text-lg">CampusMarkerket</div>
          <p className="text-sm text-gray-600 mt-2">Ship polished e-commerce sites fast.</p>
        </div>

        <div>
          <div className="font-semibold">Company</div>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/pricing">Pricing</Link></li>
            <li><Link href="/changelog">Changelog</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <div className="font-semibold">Subscribe</div>
          <form onSubmit={(e)=>{ e.preventDefault(); /* call /api/subscribe */ }} className="mt-3 flex gap-2">
            <input type="email" placeholder="you@example.com" className="p-2 border rounded w-full"/>
            <button className="px-3 py-2 bg-gray-900 text-white rounded">Join</button>
          </form>
        </div>
      </div>

      <div className="container text-xs text-gray-500 pb-6">© {new Date().getFullYear()} CampusMarket. All rights reserved.</div>
    </footer>
  );
}
