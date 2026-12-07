export default function AuthLayout({ eyebrow, title, subtitle, children }) {
  return (
    <main className="min-h-screen bg-cloud lg:grid lg:grid-cols-[1fr_0.88fr]">
      <section className="relative hidden overflow-hidden bg-ink p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="flex items-center gap-3 text-xl font-semibold">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-lime text-lg text-ink">d</span>
          downbot
        </div>
        <div className="max-w-xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.24em] text-lime">{eyebrow}</p>
          <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight xl:text-6xl">
            Every great answer starts with a conversation.
          </h1>
        </div>
        <p className="text-sm text-white/55">One quiet place for Gemini, ChatGPT, Claude, and more.</p>
      </section>

      <section className="flex min-h-screen items-center justify-center px-6 py-10 sm:px-12">
        <div className="w-full max-w-md">
          <div className="mb-10 flex items-center gap-3 lg:hidden">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-lg text-lime">d</span>
            <span className="text-xl font-semibold">downbot</span>
          </div>
          <p className="mb-3 text-sm font-semibold text-neutral-500">{eyebrow}</p>
          <h2 className="text-4xl font-semibold tracking-tight text-ink">{title}</h2>
          {subtitle && <p className="mt-3 leading-7 text-neutral-500">{subtitle}</p>}
          <div className="mt-9">{children}</div>
        </div>
      </section>
    </main>
  );
}
