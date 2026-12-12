import Link from "next/link";

const modules = [
  { number: "01", title: "Meals", detail: "Flexible meal planning and daily participation.", status: "Planned" },
  { number: "02", title: "Bazar & expenses", detail: "Transparent purchases, approvals and records.", status: "Planned" },
  { number: "03", title: "Shared finances", detail: "Paisa-accurate balances and monthly settlement.", status: "Planned" },
  { number: "04", title: "Mess community", detail: "Notices, polls, messages and shared updates.", status: "Planned" }
];

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-5 py-8 sm:px-8 lg:px-12">
      <header className="flex items-center justify-between border-b border-white/10 pb-6">
        <Link href="/" aria-label="MeesHomie home" className="flex items-center gap-3 font-semibold tracking-tight">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-violet text-xl font-black text-ink">M</span>
          <span className="text-lg">Mees<span className="text-lavender">Homie</span></span>
        </Link>
        <span className="rounded-full border border-violet/30 bg-violet/10 px-3 py-1.5 text-xs font-medium text-lavender">Foundation preview</span>
      </header>

      <section className="grid flex-1 items-center gap-12 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-24">
        <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-mint">Shared living, made simpler</p>
          <h1 className="max-w-2xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
            A better way to <span className="text-lavender">live together.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/60">
            Meals, bazar, shared expenses and mess decisions — designed to feel clear, fair and easy to manage.
          </p>
          <p className="mt-8 text-sm text-white/40">The product foundation is being built. Modules shown here are planned, not yet active.</p>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-surface/90 p-5 shadow-2xl shadow-black/20 sm:p-7">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold">Your mess workspace</p>
              <p className="mt-1 text-xs text-white/45">A preview of what is ahead</p>
            </div>
            <span className="h-2.5 w-2.5 rounded-full bg-amber" aria-label="In development" />
          </div>
          <div className="space-y-3">
            {modules.map((module) => (
              <article key={module.number} className="rounded-2xl border border-white/[0.07] bg-elevated/70 p-4">
                <div className="flex items-start gap-3">
                  <span className="pt-0.5 text-xs font-semibold text-violet">{module.number}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="text-sm font-semibold">{module.title}</h2>
                      <span className="rounded-full bg-white/[0.06] px-2.5 py-1 text-[10px] text-white/50">{module.status}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-5 text-white/45">{module.detail}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="flex flex-col gap-2 border-t border-white/10 py-5 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between">
        <span>MeesHomie · Built for better shared living</span>
        <span>Foundation stage · Not a production service</span>
      </footer>
    </main>
  );
}
