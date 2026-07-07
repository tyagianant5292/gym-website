import { site } from "@/lib/site";
import { InstagramIcon, FacebookIcon, WhatsappIcon, PhoneIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand text-black">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                  <path d="M4 4l3 2 2-2 1 3 2-2 2 2 1-3 2 2 3-2-1.5 6c1 1 1.5 2.3 1.5 3.7C22 17 18.4 20 12 20S2 17 2 13.7C2 12.3 2.5 11 3.5 10L4 4Zm4.5 9a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm7 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2ZM12 17c1.5 0 2.5-.6 3-1.5-2-.6-4-.6-6 0 .5.9 1.5 1.5 3 1.5Z" />
                </svg>
              </span>
              <span className="flex items-baseline gap-1.5">
                <span className="font-display text-xl">{site.brandLead}</span>
                <span className="text-sm font-medium text-brand">
                  {site.brandAccent}
                </span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-muted">{site.description}</p>
            <p className="mt-4 font-display text-lg text-brand">{site.tagline}</p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-muted">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                ["#about", "About"],
                ["#facilities", "Facilities"],
                ["#plans", "Membership"],
                ["#branches", "Locations"],
                ["#contact", "Free Trial"],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="text-muted transition-colors hover:text-brand">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-muted">
              Get in touch
            </h4>
            <a
              href={site.primaryPhoneHref}
              className="mt-4 flex items-center gap-2 text-sm text-muted transition-colors hover:text-brand"
            >
              <PhoneIcon className="h-4 w-4" /> {site.primaryPhone}
            </a>
            <div className="mt-4 flex gap-3">
              <Social href={site.socials.instagram} label="Instagram">
                <InstagramIcon className="h-5 w-5" />
              </Social>
              <Social href={site.socials.facebook} label="Facebook">
                <FacebookIcon className="h-5 w-5" />
              </Social>
              <Social href={site.whatsappHref} label="WhatsApp">
                <WhatsappIcon className="h-5 w-5" />
              </Social>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-sm text-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}, {site.city}. All rights reserved.
          </p>
          <p>
            Built with 🔥 in the UAE ·{" "}
            <span className="text-brand">{site.tagline}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

function Social({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid h-10 w-10 place-items-center rounded-full border border-border text-muted transition-colors hover:border-brand hover:text-brand"
    >
      {children}
    </a>
  );
}
