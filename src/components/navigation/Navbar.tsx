"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PROFILE } from "@/content/profile";

const NAV_LINKS = [
  { label: "Projects", href: "/#projects" },
  { label: "About", href: "/#about" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/#contact" },
];

interface NavbarProps {
  variant?: "hero" | "solid";
}

export function Navbar({ variant = "solid" }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className={
        variant === "hero"
          ? "relative z-30 w-full"
          : "sticky top-0 z-40 w-full border-b border-border-hairline bg-bg-primary/90 backdrop-blur-sm"
      }
    >
      <nav
        aria-label="Primary navigation"
        className="editorial-container flex h-16 items-center justify-between md:h-20"
      >
        <Link
          href="/"
          data-hero-nav={variant === "hero" ? "" : undefined}
          className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-text-primary transition-colors hover:text-text-secondary focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-text-primary"
        >
          FAHEEM MUKRI
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href !== "/#projects" &&
                item.href !== "/#about" &&
                item.href !== "/#contact" &&
                pathname === item.href;
              return (
                <li
                  key={item.label}
                  data-hero-nav={variant === "hero" ? "" : undefined}
                >
                  <Link
                    href={item.href}
                    className={`text-[13px] tracking-[0.02em] transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-text-primary ${
                      isActive
                        ? "text-text-primary underline underline-offset-4"
                        : "text-text-secondary hover:text-text-primary"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div
            aria-hidden="true"
            data-hero-nav={variant === "hero" ? "" : undefined}
            className="h-3.5 w-px bg-border-subtle"
          />

          <div className="flex items-center gap-5">
            <a
              href={PROFILE.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              data-hero-nav={variant === "hero" ? "" : undefined}
              className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.1em] text-text-secondary transition-colors hover:text-text-primary focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-text-primary"
            >
              GitHub
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              data-hero-nav={variant === "hero" ? "" : undefined}
              className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.1em] text-text-secondary transition-colors hover:text-text-primary focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-text-primary"
            >
              LinkedIn
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          data-hero-nav={variant === "hero" ? "" : undefined}
          className="inline-flex h-10 w-10 items-center justify-center border border-border-subtle text-text-primary transition-colors hover:border-border-strong md:hidden"
        >
          {mobileOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile menu drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-border-subtle bg-bg-secondary md:hidden"
        >
          <div className="editorial-container flex flex-col gap-1 py-6">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-border-hairline py-3.5 font-display text-2xl uppercase tracking-tight text-text-primary transition-colors hover:text-text-secondary"
              >
                {item.label}
              </Link>
            ))}
            <div className="flex items-center gap-6 pt-5">
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.1em] text-text-secondary hover:text-text-primary"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.1em] text-text-secondary hover:text-text-primary"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
