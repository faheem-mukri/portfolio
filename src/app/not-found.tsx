import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-bg-primary text-text-primary">
      <Navbar />
      <main className="editorial-container flex flex-1 flex-col justify-center py-24">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-text-muted">
          Error 404
        </p>
        <h1 className="mt-3 font-display text-6xl font-bold uppercase tracking-[-0.03em] text-text-primary md:text-8xl">
          Page Not Found
        </h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-text-secondary">
          The requested route does not exist or has been moved. Return to the main portfolio or browse the project case studies.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 border border-text-primary bg-text-primary px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-bg-primary transition-colors hover:bg-transparent hover:text-text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Return home
          </Link>
          <Link
            href="/projects"
            className="font-mono text-xs uppercase tracking-[0.12em] text-text-secondary transition-colors hover:text-text-primary"
          >
            Browse projects
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
