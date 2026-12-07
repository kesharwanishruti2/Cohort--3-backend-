import { useState } from "react";
import { Link } from "react-router-dom";

export default function AuthForm({ mode, onSubmit, isLoading, error }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  function update(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function submit(event) {
    event.preventDefault();
    onSubmit(form);
  }

  const isRegister = mode === "register";

  return (
    <form onSubmit={submit} className="space-y-5">
      {isRegister && (
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-neutral-700">Name</span>
          <input name="name" value={form.name} onChange={update} required minLength={2} maxLength={50} autoComplete="name" className="h-12 w-full rounded-xl border border-neutral-200 bg-white px-4 outline-none transition focus:border-neutral-400" placeholder="Alex Morgan" />
        </label>
      )}
      <label className="block">
        <span className="mb-2 block text-sm font-medium text-neutral-700">Email</span>
        <input name="email" type="email" value={form.email} onChange={update} required autoComplete="email" className="h-12 w-full rounded-xl border border-neutral-200 bg-white px-4 outline-none transition focus:border-neutral-400" placeholder="you@example.com" />
      </label>
      <label className="block">
        <span className="mb-2 block text-sm font-medium text-neutral-700">Password</span>
        <input name="password" type="password" value={form.password} onChange={update} required minLength={isRegister ? 8 : 1} autoComplete={isRegister ? "new-password" : "current-password"} className="h-12 w-full rounded-xl border border-neutral-200 bg-white px-4 outline-none transition focus:border-neutral-400" placeholder="Enter your password" />
      </label>
      {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      <button type="submit" disabled={isLoading} className="h-12 w-full rounded-xl bg-ink text-sm font-semibold text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60">
        {isLoading ? "Please wait..." : isRegister ? "Create account" : "Sign in"}
      </button>
      <p className="pt-2 text-center text-sm text-neutral-500">
        {isRegister ? "Already have an account?" : "New to Downbot?"}{" "}
        <Link to={isRegister ? "/login" : "/register"} className="font-semibold text-ink underline decoration-neutral-300 underline-offset-4">
          {isRegister ? "Sign in" : "Create account"}
        </Link>
      </p>
    </form>
  );
}
