"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { MenuIcon, CloseIcon, PhoneIcon } from "./Icons";

const links = [
  { href: "#about", label: "About" },
  { href: "#facilities", label: "Facilities" },
  { href: "#plans", label: "Membership" },
  { href: "#trainers", label: "Coaches" },
  { href: "#branches", label: "Locations" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5 group">
          <Logo />
          <span className="flex items-baseline gap-1.5">
            <span className="font-display text-xl leading-none tracking-wide">
              {site.brandLead}
            </span>
            <span className="text-sm font-medium text-brand">{site.brandAccent}</span>
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-muted transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
          <a
            href={site.primaryPhoneHref}
            className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-black transition-transform hover:scale-105"
          >
            <PhoneIcon className="h-4 w-4" />
            Call Now
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg p-2 text-foreground md:hidden"
        >
          {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden border-border bg-background/95 backdrop-blur-md transition-[max-height] duration-300 ${
          open ? "max-h-96 border-b" : "max-h-0"
        }`}
      >
        <div className="flex flex-col gap-1 px-5 py-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-base font-medium text-muted hover:bg-surface hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
          <a
            href={site.primaryPhoneHref}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-4 py-3 font-semibold text-black"
          >
            <PhoneIcon className="h-4 w-4" />
            {site.primaryPhone}
          </a>
        </div>
      </div>
    </header>
  );
}

function Logo() {
  return (
    <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand text-black shadow-[0_0_20px_-4px_var(--brand-glow)]">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M4 4l3 2 2-2 1 3 2-2 2 2 1-3 2 2 3-2-1.5 6c1 1 1.5 2.3 1.5 3.7C22 17 18.4 20 12 20S2 17 2 13.7C2 12.3 2.5 11 3.5 10L4 4Zm4.5 9a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm7 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2ZM12 17c1.5 0 2.5-.6 3-1.5-2-.6-4-.6-6 0 .5.9 1.5 1.5 3 1.5Z" />
      </svg>
    </span>
  );
}
