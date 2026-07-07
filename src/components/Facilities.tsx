import Reveal from "./Reveal";
import { facilities } from "@/lib/site";
import { facilityIcons } from "./Icons";

export default function Facilities() {
  return (
    <section id="facilities" className="relative border-t border-border py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
            What&apos;s inside
          </p>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
            Everything you need to grow
          </h2>
          <p className="mt-4 text-lg text-muted">
            Fully-loaded floors with the gear serious lifters actually use.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map((f, i) => {
            const Icon = facilityIcons[f.icon];
            return (
              <Reveal key={f.title} delay={i * 70}>
                <article className="group h-full rounded-2xl border border-border bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand/60 hover:bg-surface-2">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-black">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold">{f.title}</h3>
                  <p className="mt-2 text-muted">{f.desc}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
