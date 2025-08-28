// components/layout/Navbar.tsx
"use client";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useSession, signIn, signOut } from "next-auth/react";

type ProductSuggestion = { id: string; name: string };

export default function Navbar() {
  const { data: session } = useSession();
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<ProductSuggestion[]>([]);
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const debounceRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!containerRef.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  useEffect(() => {
    if (!query) {
      setSuggestions([]);
      return;
    }
    setOpen(true);
    if (debounceRef.current) window.clearTimeout(debounceRef.current);
    debounceRef.current = window.setTimeout(async () => {
      const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
      if (res.ok) {
        const data = await res.json();
        setSuggestions(data);
      }
    }, 220);
  }, [query]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!query) return;
    router.push(`/search?q=${encodeURIComponent(query)}`);
    setOpen(false);
  }

  return (
    <header className="border-b">
      <nav className="container flex items-center justify-between py-4 gap-4">
        <div className="flex items-center gap-6">
          <Link href="/" className="font-bold text-lg">CampusMarket</Link>
          <Link href="/products" className="hidden sm:inline">Products</Link>
        </div>

        <div ref={containerRef} className="flex-1 max-w-xl mx-4 relative">
          <form onSubmit={onSubmit} className="flex">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full p-2 border rounded-l"
              onFocus={() => query && setOpen(true)}
            />
            <button className="px-4 bg-gray-900 text-white rounded-r">Search</button>
          </form>

          {open && suggestions.length > 0 && (
            <div className="absolute left-0 right-0 bg-white border mt-1 rounded shadow z-50">
              {suggestions.map((s) => (
                <div key={s.id} className="px-3 py-2 hover:bg-gray-50 cursor-pointer" onClick={() => { router.push(`/products/${s.id}`); setOpen(false); }}>
                  {s.name}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-4">
          <Link href="/cart" className="hidden sm:inline">Cart</Link>

          {!session ? (
            <>
              <button onClick={() => signIn()} className="px-3 py-1 border rounded">Sign in</button>
              <Link href="/auth/signup" className="px-3 py-1 bg-blue-600 text-white rounded">Sign up</Link>
            </>
          ) : (
            <>
              <span className="text-sm">Hi, {session.user?.name ?? session.user?.email}</span>
              <button onClick={() => signOut()} className="px-3 py-1 border rounded">Sign out</button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
