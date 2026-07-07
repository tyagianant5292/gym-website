import Reveal from "./Reveal";
import { branches } from "@/lib/site";
import { PinIcon, PhoneIcon, ClockIcon } from "./Icons";

export default function Branches() {
  return (
    <section id="branches" className="relative border-t border-border py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
            Locations
          </p>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
            Three branches across Abu Dhabi
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {branches.map((b, i) => (
            <Reveal key={b.name} delay={i * 80}>
              <article
                className={`flex h-full flex-col rounded-2xl border p-7 ${
                  b.highlight
                    ? "border-brand bg-surface-2"
                    : "border-border bg-surface"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold">Tiger Gym — {b.name}</h3>
                  {b.highlight && (
                    <span className="rounded-full bg-brand px-2.5 py-1 text-xs font-bold text-black">
                      24/7
                    </span>
                  )}
                </div>

                <div className="mt-5 space-y-3 text-muted">
                  <p className="flex items-start gap-3">
                    <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                    {b.area}
                  </p>
                  <p className="flex items-center gap-3">
                    <ClockIcon className="h-5 w-5 shrink-0 text-brand" />
                    {b.hours}
                  </p>
                  <a
                    href={b.phoneHref}
                    className="flex items-center gap-3 transition-colors hover:text-brand"
                  >
                    <PhoneIcon className="h-5 w-5 shrink-0 text-brand" />
                    {b.phone}
                  </a>
                </div>

                <a
                  href={b.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 rounded-full border border-border py-2.5 text-center text-sm font-semibold transition-colors hover:border-brand hover:text-brand"
                >
                  Get Directions
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
