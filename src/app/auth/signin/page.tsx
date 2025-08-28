"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignInPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await signIn("credentials", { redirect: false, email: form.email, password: form.password });
    if (res?.error) setError("Invalid credentials");
    else router.push("/dashboard");
  }

  return (
    <div className="max-w-md mx-auto py-12">
      <h1 className="text-2xl font-bold mb-4">Sign in</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <input required type="email" value={form.email} onChange={(e)=>setForm({...form, email:e.target.value})} placeholder="Email" className="w-full p-3 border rounded" />
        <input required type="password" value={form.password} onChange={(e)=>setForm({...form, password:e.target.value})} placeholder="Password" className="w-full p-3 border rounded" />
        <button type="submit" className="w-full px-4 py-2 bg-blue-600 text-white rounded">Sign in</button>
      </form>

      <div className="mt-4">
        <button onClick={() => signIn("github")} className="w-full px-4 py-2 border rounded">Sign in with GitHub</button>
      </div>
      {error && <div className="text-red-600 mt-3">{error}</div>}
    </div>
  );
}
