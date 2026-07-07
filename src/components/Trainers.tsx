import Reveal from "./Reveal";
import { trainers } from "@/lib/site";

export default function Trainers() {
  return (
    <section id="trainers" className="relative border-t border-border py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
            The team
          </p>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
            Coaches who&apos;ve been there
          </h2>
          <p className="mt-4 text-lg text-muted">
            Certified, experienced and genuinely invested in your progress.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trainers.map((t, i) => (
            <Reveal key={t.name} delay={i * 80}>
              <article className="group overflow-hidden rounded-2xl border border-border bg-surface">
                <div className="relative flex h-56 items-center justify-center overflow-hidden stripes bg-surface-2">
                  <div
                    className="absolute inset-0 opacity-40"
                    style={{
                      background:
                        "radial-gradient(80% 80% at 50% 20%, rgba(249,115,22,0.25), transparent 60%)",
                    }}
                  />
                  <span className="font-display text-7xl text-brand/80 transition-transform duration-300 group-hover:scale-110">
                    {t.initials}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold">{t.name}</h3>
                  <p className="text-brand">{t.role}</p>
                  <p className="mt-1 text-sm text-muted">{t.specialty}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
