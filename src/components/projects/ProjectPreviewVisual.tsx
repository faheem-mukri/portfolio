import Image from "next/image";
import type { ProjectCaseStudy } from "@/content/projects";

interface ProjectPreviewVisualProps {
  project: ProjectCaseStudy;
}

export function ProjectPreviewVisual({ project }: ProjectPreviewVisualProps) {
  switch (project.bentoVariant) {
    case "invoiceforge":
      return (
        <div
          data-project-media=""
          className="flex h-full min-h-[260px] flex-col justify-between overflow-hidden border border-border-hairline bg-bg-primary p-3 sm:min-h-[320px]"
        >
          <div className="grid flex-1 grid-cols-1 gap-3 md:grid-cols-12">
            <div className="relative min-h-[200px] overflow-hidden border border-border-hairline bg-bg-secondary md:col-span-7">
              <Image
                src="/images/projects/invoiceforge-home.png"
                alt="InvoiceForge dashboard metrics and revenue overview"
                fill
                sizes="(max-width: 768px) 100vw, 45vw"
                data-project-parallax=""
                className="scale-[1.03] object-cover object-bottom transition-transform duration-500 ease-editorial group-hover:scale-[1.06]"
              />
            </div>
            <div className="relative hidden overflow-hidden border border-border-hairline bg-bg-secondary md:col-span-5 md:block">
              <Image
                src="/images/projects/invoiceforge-builder.png"
                alt="InvoiceForge live split-pane PDF invoice generator"
                fill
                sizes="(max-width: 768px) 100vw, 30vw"
                data-project-parallax=""
                className="scale-[1.03] object-cover object-top transition-transform duration-500 ease-editorial group-hover:scale-[1.06]"
              />
            </div>
          </div>
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted">
            <span>Dashboard &amp; Split-Pane Builder</span>
            <span>Live App Captures</span>
          </div>
        </div>
      );

    case "pixora":
      return (
        <div
          data-project-media=""
          className="relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden border border-border-hairline bg-bg-primary p-3 sm:min-h-[320px]"
        >
          <div className="relative flex-1 overflow-hidden border border-border-hairline bg-bg-secondary">
            <Image
              src="/images/projects/pixora-feed.png"
              alt="Pixora responsive masonry discovery feed"
              fill
              sizes="(max-width: 768px) 100vw, 35vw"
              data-project-parallax=""
              className="scale-[1.03] object-cover object-top transition-transform duration-500 ease-editorial group-hover:scale-[1.06]"
            />
          </div>
          <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted">
            <span>Masonry Discovery Grid</span>
            <span>Pexels Proxy + LRU</span>
          </div>
        </div>
      );

    case "tinylitgpt":
      return (
        <div
          data-project-media=""
          className="flex h-full min-h-[220px] flex-col justify-between border border-border-hairline bg-bg-primary p-4 md:p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-hairline pb-3 font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted">
            <span>Decoder-Only Transformer · model/gpt.py</span>
            <span>~50M Params</span>
          </div>

          {/* Technical architecture flow & causal mask matrix */}
          <div className="my-4 grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-center">
            <div className="min-w-0 space-y-2 sm:col-span-7">
              {[
                { label: "SentencePiece BPE", meta: "10k vocab · T ≤ 128" },
                { label: "Tok + Pos Embeddings", meta: "d_model = 512" },
                { label: "8× Causal Attn Blocks", meta: "8 heads · Pre-LN" },
                { label: "LM Head & Cross-Entropy", meta: "Loss ~5.0 → ~1.0" },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border border-border-hairline bg-bg-secondary px-3 py-2 font-mono text-[11px]"
                >
                  <span className="text-text-primary">{row.label}</span>
                  <span className="text-[10px] text-text-secondary">{row.meta}</span>
                </div>
              ))}
            </div>

            {/* Lower-triangular causal attention mask representation */}
            <div className="flex flex-col items-start justify-center border border-border-hairline bg-bg-secondary p-3 sm:col-span-5">
              <span className="mb-2 font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted">
                Causal Mask (tril)
              </span>
              <div className="grid w-full grid-cols-6 gap-1">
                {Array.from({ length: 36 }).map((_, idx) => {
                  const row = Math.floor(idx / 6);
                  const col = idx % 6;
                  const visible = col <= row;
                  return (
                    <div
                      key={idx}
                      aria-hidden="true"
                      className={`aspect-square border ${
                        visible
                          ? "border-text-secondary/40 bg-text-primary/20"
                          : "border-border-hairline bg-bg-primary"
                      }`}
                    />
                  );
                })}
              </div>
              <span className="mt-2 font-mono text-[10px] text-text-secondary">
                softmax(Q·Kᵀ / √d_k)
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted">
            <span>TinyStories + WikiText (~10M tokens)</span>
            <span>AdamW · lr 3e-4</span>
          </div>
        </div>
      );

    case "bmo":
      return (
        <div
          data-project-media=""
          className="flex h-full min-h-[220px] flex-col justify-between border border-border-hairline bg-bg-primary p-4 md:p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-hairline pb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">
            <span>Companion Loop Schematic</span>
            <span className="border border-border-subtle px-1.5 py-0.5 text-text-secondary">
              Experimental
            </span>
          </div>

          {/* Minimal monochromatic companion faceplate + pipeline */}
          <div className="my-4 grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-stretch">
            <div className="flex flex-col items-center justify-center border border-border-hairline bg-bg-secondary p-4 sm:col-span-5">
              <div className="flex h-24 w-full max-w-[140px] flex-col items-center justify-center border border-border-subtle bg-bg-primary px-4">
                <div className="flex w-full items-center justify-around">
                  <span className="h-2.5 w-2.5 rounded-full bg-text-primary" />
                  <span className="h-2.5 w-2.5 rounded-full bg-text-primary" />
                </div>
                <div className="mt-4 h-1.5 w-8 border-b border-l border-r border-text-primary/80" />
              </div>
              <span className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted">
                Display Concept
              </span>
            </div>

            <div className="flex flex-col justify-between gap-2 sm:col-span-7">
              {[
                { label: "Qwen3 + Ollama", state: "Active" },
                { label: "Persistent Memory", state: "Exploring" },
                { label: "Voice STT / TTS", state: "Planned" },
                { label: "Raspberry Pi Body", state: "Planned" },
              ].map((stage) => (
                <div
                  key={stage.label}
                  className="flex items-center justify-between border border-border-hairline bg-bg-secondary px-3 py-2 font-mono text-[11px]"
                >
                  <span className="text-text-primary">{stage.label}</span>
                  <span className="text-[10px] uppercase tracking-[0.08em] text-text-secondary">
                    {stage.state}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted">
            <span>Local-First Inference</span>
            <span>Python Runtime</span>
          </div>
        </div>
      );
  }
}
