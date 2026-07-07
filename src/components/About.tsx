import Reveal from "./Reveal";
import { site } from "@/lib/site";

export default function About() {
  return (
    <section id="about" className="relative border-t border-border py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
              Who we are
            </p>
            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
              A real gym for people who are{" "}
              <span className="text-gradient">actually serious.</span>
            </h2>
            <p className="mt-6 text-lg text-muted">
              No fluff, no fancy juice bars pretending to be a gym. {site.name} is
              built on heavy iron, honest coaching and a community that shows up.
              Whether you&apos;re chasing mass, cutting fat or prepping for the stage —
              we&apos;ve got the equipment and the people to get you there.
            </p>
            <p className="mt-4 text-lg text-muted">
              Three locations across {site.city}, with our Al Hisn main branch open{" "}
              <span className="font-semibold text-foreground">24 hours a day</span> so
              your schedule is never an excuse.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Bodybuilding", "Powerlifting", "Fat Loss", "Contest Prep"].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-border bg-surface px-4 py-1.5 text-sm text-muted"
                >
                  {t}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="grid grid-cols-2 gap-4">
              <StatCard big value={`${site.rating}★`} label="Google rating" />
              <StatCard value={`${site.reviewCount}+`} label="Reviews" />
              <StatCard value="24/7" label="Open main branch" />
              <StatCard big value="3" label="Locations in AD" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function StatCard({
  value,
  label,
  big = false,
}: {
  value: string;
  label: string;
  big?: boolean;
}) {
  return (
    <div
      className={`stripes flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 ${
        big ? "row-span-1" : ""
      }`}
    >
      <div className="font-display text-4xl text-gradient sm:text-5xl">{value}</div>
      <div className="mt-3 text-sm uppercase tracking-wide text-muted">{label}</div>
    </div>
  );
}
