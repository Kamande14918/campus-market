// components/marketing/NewsletterCta.tsx
"use client";
import { useState } from "react";

export default function NewsletterCta() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    const res = await fetch("/api/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    setStatus(res.ok ? "Thanks — check your email!" : "Something went wrong");
  }

  return (
    <div className="mt-12 p-8 bg-gradient-to-r from-indigo-600 to-indigo-500 text-white rounded-lg">
      <div className="max-w-2xl mx-auto text-center">
        <h3 className="text-2xl font-bold">Join our newsletter</h3>
        <p className="mt-2">New products, early access, and product tutorials.</p>

        <form onSubmit={onSubmit} className="mt-6 flex gap-2 justify-center">
          <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="you@example.com" required className="p-3 rounded text-black w-64" />
          <button className="px-4 py-2 bg-white text-indigo-600 rounded font-semibold">Join</button>
        </form>
        {status && <div className="mt-3 text-sm">{status}</div>}
      </div>
    </div>
  );
}
