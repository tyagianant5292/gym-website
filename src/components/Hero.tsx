import Image from "next/image";
import { site } from "@/lib/site";
import { StarIcon, WhatsappIcon } from "./Icons";

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden">
      {/* Background layers */}
      <Image
        src="/gym/hero.jpg"
        alt="Inside the gym"
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-30 object-cover"
      />
      {/* Overlays: dark enough on the left for readable text, but the gym
          photo stays clearly visible on the right. */}
      <div className="absolute inset-0 -z-20 bg-background/30" />
      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-background via-background/75 to-transparent" />
      <div className="absolute inset-0 -z-20 bg-gradient-to-t from-background via-transparent to-background/20" />
      <div
        className="absolute inset-0 -z-10 opacity-80"
        style={{
          background:
            "radial-gradient(120% 90% at 80% 0%, rgba(249,115,22,0.16), transparent 55%), radial-gradient(90% 80% at 10% 100%, rgba(234,88,12,0.10), transparent 50%)",
        }}
      />
      <div className="stripes absolute inset-0 -z-10" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-background to-transparent" />

      <div className="mx-auto w-full max-w-7xl px-5 pt-28 pb-16 sm:px-8">
        <div className="max-w-3xl">
          <div className="reveal inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3.5 py-1.5 text-xs font-medium text-muted backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
            </span>
            Open 24 Hours · {site.city}
          </div>

          <h1
            className="reveal mt-6 font-display text-6xl leading-[0.92] sm:text-7xl lg:text-8xl"
            style={{ animationDelay: "80ms" }}
          >
            Train Hard.<br />
            <span className="text-gradient">Get Results.</span>
          </h1>

          <p
            className="reveal mt-6 max-w-xl text-lg text-muted"
            style={{ animationDelay: "160ms" }}
          >
            {site.name} is a modern strength &amp; fitness gym in {site.city}.
            Premium equipment, serious coaching, zero excuses.{" "}
            <span className="font-semibold text-brand">{site.tagline}.</span>
          </p>

          <div
            className="reveal mt-8 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "240ms" }}
          >
            <a
              href="#plans"
              className="glow rounded-full bg-brand px-7 py-3.5 font-semibold text-black transition-transform hover:scale-[1.03]"
            >
              View Membership
            </a>
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-6 py-3.5 font-semibold text-foreground backdrop-blur transition-colors hover:border-brand hover:text-brand"
            >
              <WhatsappIcon className="h-5 w-5" />
              WhatsApp Us
            </a>
          </div>

          {/* Trust strip */}
          <div
            className="reveal mt-12 flex flex-wrap items-center gap-x-8 gap-y-4"
            style={{ animationDelay: "320ms" }}
          >
            <div className="flex items-center gap-2">
              <div className="flex text-brand">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon
                    key={i}
                    className={`h-5 w-5 ${i < Math.round(site.rating) ? "opacity-100" : "opacity-25"}`}
                  />
                ))}
              </div>
              <span className="text-sm text-muted">
                <span className="font-bold text-foreground">{site.rating}</span> ·{" "}
                {site.reviewCount} Google reviews
              </span>
            </div>
            <Divider />
            <Stat value="3" label="Locations" />
            <Divider />
            <Stat value="24/7" label="Main branch" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-display text-2xl leading-none text-foreground">{value}</div>
      <div className="text-xs uppercase tracking-wide text-muted">{label}</div>
    </div>
  );
}

function Divider() {
  return <div className="hidden h-8 w-px bg-border sm:block" />;
}
