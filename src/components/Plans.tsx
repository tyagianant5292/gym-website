import Reveal from "./Reveal";
import { plans, ptPlans } from "@/lib/site";
import { CheckIcon } from "./Icons";

export default function Plans() {
  return (
    <section id="plans" className="relative border-t border-border py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
            Membership
          </p>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
            Pick your plan. Start today.
          </h2>
          <p className="mt-4 text-lg text-muted">
            Simple pricing, no hidden fees. All plans include full access to every
            zone and machine.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 70}>
              <div
                className={`relative flex h-full flex-col rounded-2xl border p-7 transition-all duration-300 ${
                  p.featured
                    ? "border-brand bg-surface-2 glow lg:-translate-y-3"
                    : "border-border bg-surface hover:border-brand/50"
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand px-3 py-1 text-xs font-bold uppercase tracking-wide text-black">
                    Most Popular
                  </span>
                )}
                <div className="text-sm font-medium uppercase tracking-wide text-muted">
                  {p.name}
                </div>
                <p className="mt-1 text-sm text-brand">{p.tagline}</p>
                <div className="mt-5 flex items-baseline gap-1.5">
                  <span className="text-sm text-muted">AED</span>
                  <span className="font-display text-5xl">{p.price}</span>
                </div>
                <div className="text-sm text-muted">{p.period}</div>

                <ul className="mt-6 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                      <span className="text-muted">{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`mt-7 rounded-full py-3 text-center font-semibold transition-transform hover:scale-[1.03] ${
                    p.featured
                      ? "bg-brand text-black"
                      : "border border-border bg-transparent text-foreground hover:border-brand hover:text-brand"
                  }`}
                >
                  Get Started
                </a>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-muted">
          Prices in AED. Student &amp; couple discounts available — ask at reception.
        </p>

        {/* ── Personal Training ─────────────────────────────── */}
        <div className="mt-24">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
              1-on-1 coaching
            </p>
            <h3 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">
              Personal Training
            </h3>
            <p className="mt-4 text-lg text-muted">
              Work directly with a certified coach on a plan built around your goals.
            </p>
          </Reveal>

          <div className="mx-auto mt-12 grid max-w-5xl gap-5 sm:grid-cols-3">
            {ptPlans.map((p, i) => (
              <Reveal key={p.name} delay={i * 70}>
                <div
                  className={`relative flex h-full flex-col rounded-2xl border p-7 transition-all duration-300 ${
                    p.featured
                      ? "border-brand bg-surface-2 glow"
                      : "border-border bg-surface hover:border-brand/50"
                  }`}
                >
                  {p.featured && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand px-3 py-1 text-xs font-bold uppercase tracking-wide text-black">
                      Popular
                    </span>
                  )}
                  <div className="text-sm font-medium uppercase tracking-wide text-muted">
                    {p.name}
                  </div>
                  <p className="mt-1 text-sm text-brand">{p.sessions}</p>
                  <div className="mt-5 flex items-baseline gap-1.5">
                    <span className="text-sm text-muted">AED</span>
                    <span className="font-display text-5xl">{p.price}</span>
                  </div>
                  <div className="text-sm text-muted">{p.period}</div>

                  <ul className="mt-6 flex-1 space-y-3">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm">
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                        <span className="text-muted">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className={`mt-7 rounded-full py-3 text-center font-semibold transition-transform hover:scale-[1.03] ${
                      p.featured
                        ? "bg-brand text-black"
                        : "border border-border bg-transparent text-foreground hover:border-brand hover:text-brand"
                    }`}
                  >
                    Book a Coach
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
