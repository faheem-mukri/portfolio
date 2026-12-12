import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/content/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-hairline bg-bg-primary py-10">
      <div className="editorial-container flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-text-secondary">
          <span className="uppercase tracking-[0.12em] text-text-primary">
            {PROFILE.name}
          </span>
          <span aria-hidden="true" className="text-text-muted">
            /
          </span>
          <span>{PROFILE.location}</span>
          <span aria-hidden="true" className="text-text-muted">
            /
          </span>
          <span>© {year}</span>
        </div>

        <div className="flex flex-wrap items-center gap-6 font-mono text-xs uppercase tracking-[0.1em] text-text-secondary">
          <Link href="/projects" className="transition-colors hover:text-text-primary">
            Projects
          </Link>
          <Link href="/about" className="transition-colors hover:text-text-primary">
            About
          </Link>
          <Link href="/resume" className="transition-colors hover:text-text-primary">
            Resume
          </Link>
          <a
            href={PROFILE.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-text-primary"
          >
            GitHub
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-text-primary"
          >
            LinkedIn
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
