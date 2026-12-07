import { useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "../features/Auth/hooks/useAuth";
import AuthPage from "../features/Auth/ui/AuthPage";

function HomePage() {
  const { user, logout, refreshSession } = useAuth();

  useEffect(() => {
    if (!user) refreshSession();
  }, []);

  if (!user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-cloud">
        <Navigate to="/login" replace />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-cloud px-6 py-8 sm:px-10">
      <header className="mx-auto flex max-w-5xl items-center justify-between">
        <div className="flex items-center gap-3 text-xl font-semibold">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-lg text-lime">d</span>
          downbot
        </div>
        <button onClick={logout} className="rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-sm font-semibold transition hover:border-neutral-400">
          Sign out
        </button>
      </header>
      <section className="mx-auto mt-24 max-w-3xl text-center">
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-neutral-400">Good to see you</p>
        <h1 className="text-5xl font-semibold tracking-tight text-ink sm:text-6xl">Hello, {user.name}.</h1>
        <p className="mx-auto mt-6 max-w-lg leading-7 text-neutral-500">
          Your Downbot account is ready. Conversation features are waiting for the next build.
        </p>
      </section>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/register" element={<AuthPage mode="register" />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
