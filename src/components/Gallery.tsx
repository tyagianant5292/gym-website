import Reveal from "./Reveal";
import { site } from "@/lib/site";
import { InstagramIcon } from "./Icons";

// Placeholder tiles rendered with gradients. Jab real photos aa jaayein,
// inhe <Image> se replace kar dena — /public/gallery/ me daal do.
const tiles = [
  { span: "sm:col-span-2 sm:row-span-2", label: "Free Weights Floor", hue: 24 },
  { span: "", label: "Squat Racks", hue: 18 },
  { span: "", label: "Cable Zone", hue: 30 },
  { span: "sm:col-span-2", label: "Cardio Deck", hue: 14 },
  { span: "", label: "Locker Rooms", hue: 22 },
];

export default function Gallery() {
  return (
    <section className="relative border-t border-border py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
              Inside the gym
            </p>
            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
              Where the work happens
            </h2>
          </div>
          <a
            href={site.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-brand hover:text-brand"
          >
            <InstagramIcon className="h-4 w-4" />
            @fitinfinityagi
          </a>
        </Reveal>

        <div className="mt-12 grid auto-rows-[200px] grid-cols-2 gap-4 sm:grid-cols-4">
          {tiles.map((t, i) => (
            <Reveal
              key={t.label}
              delay={i * 60}
              className={`group relative overflow-hidden rounded-2xl border border-border ${t.span}`}
            >
              <div
                className="absolute inset-0 stripes transition-transform duration-500 group-hover:scale-105"
                style={{
                  background: `linear-gradient(140deg, hsl(${t.hue} 70% 12%), hsl(${t.hue} 60% 6%))`,
                }}
              />
              <div className="absolute inset-0 flex items-end p-5">
                <span className="text-sm font-semibold uppercase tracking-wide text-foreground/80">
                  {t.label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
