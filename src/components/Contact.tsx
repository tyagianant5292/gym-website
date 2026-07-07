"use client";

import { useState, type FormEvent } from "react";
import { site, plans, ptPlans, branches } from "@/lib/site";
import { PhoneIcon, WhatsappIcon, PinIcon } from "./Icons";

type Status = "idle" | "submitting" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setError("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Something went wrong");
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <section id="contact" className="relative border-t border-border py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left: pitch + contact info */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
              Get started
            </p>
            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
              Book your free trial session
            </h2>
            <p className="mt-4 text-lg text-muted">
              Drop your details and the team will call you back to set up a walkthrough
              and your first workout. No commitment, no pressure.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={site.primaryPhoneHref}
                className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-brand"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand/15 text-brand">
                  <PhoneIcon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm text-muted">Call us</span>
                  <span className="font-semibold">{site.primaryPhone}</span>
                </span>
              </a>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-brand"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand/15 text-brand">
                  <WhatsappIcon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm text-muted">WhatsApp</span>
                  <span className="font-semibold">{site.whatsapp}</span>
                </span>
              </a>
              <a
                href={site.socials.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-brand"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand/15 text-brand">
                  <PinIcon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm text-muted">Main branch</span>
                  <span className="font-semibold">{branches[0].area}</span>
                </span>
              </a>
            </div>
          </div>

          {/* Right: form */}
          <div className="rounded-3xl border border-border bg-surface p-7 sm:p-9">
            {status === "success" ? (
              <div className="flex h-full min-h-[26rem] flex-col items-center justify-center text-center">
                <div className="grid h-16 w-16 place-items-center rounded-full bg-brand text-black">
                  <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                    <path d="m5 12 4.5 4.5L19 7" />
                  </svg>
                </div>
                <h3 className="mt-6 font-display text-3xl">You&apos;re in!</h3>
                <p className="mt-3 max-w-sm text-muted">
                  Thanks for reaching out. Our team will call you back shortly to set
                  up your free session. See you on the floor. 💪
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-6 text-sm font-semibold text-brand hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                <Field label="Full name" name="name" placeholder="e.g. Anant Tyagi" required />
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    label="Phone"
                    name="phone"
                    type="tel"
                    placeholder="05X XXX XXXX"
                    required
                  />
                  <Field
                    label="Email"
                    name="email"
                    type="email"
                    placeholder="you@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="plan" className="mb-1.5 block text-sm font-medium">
                    Interested in
                  </label>
                  <select
                    id="plan"
                    name="plan"
                    defaultValue=""
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none transition-colors focus:border-brand"
                  >
                    <option value="" disabled>
                      Select a plan…
                    </option>
                    {plans.map((p) => (
                      <option key={p.name} value={p.name}>
                        {p.name} — AED {p.price}
                      </option>
                    ))}
                    {ptPlans.map((p) => (
                      <option key={p.name} value={p.name}>
                        {p.name} — AED {p.price}
                      </option>
                    ))}
                    <option value="Just a tour">Just a tour / info</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
                    Message <span className="text-muted">(optional)</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Your goals, questions, preferred branch…"
                    className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-brand"
                  />
                </div>

                {status === "error" && (
                  <p className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="glow w-full rounded-full bg-brand py-3.5 font-semibold text-black transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "submitting" ? "Sending…" : "Claim Free Session"}
                </button>
                <p className="text-center text-xs text-muted">
                  By submitting you agree to be contacted by {site.name}.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium">
        {label} {required && <span className="text-brand">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-brand"
      />
    </div>
  );
}
