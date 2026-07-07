import Reveal from "./Reveal";
import { reviews, site } from "@/lib/site";
import { StarIcon } from "./Icons";

export default function Reviews() {
  return (
    <section className="relative border-t border-border py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
            Reviews
          </p>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
            Rated {site.rating} by {site.reviewCount}+ lifters
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 80}>
              <figure className="flex h-full flex-col rounded-2xl border border-border bg-surface p-7">
                <div className="flex text-brand">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <StarIcon
                      key={j}
                      className={`h-5 w-5 ${j < r.rating ? "opacity-100" : "opacity-25"}`}
                    />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-muted">
                  &ldquo;{r.text}&rdquo;
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-brand/15 font-semibold text-brand">
                    {r.name.charAt(0)}
                  </span>
                  <div>
                    <div className="font-semibold">{r.name}</div>
                    <div className="text-xs text-muted">Google review</div>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={site.socials.googleReviews}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-semibold transition-colors hover:border-brand hover:text-brand"
          >
            Read all reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
}
