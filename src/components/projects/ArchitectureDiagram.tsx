import type { ArchitectureEdge, ArchitectureNode } from "@/content/projects";

interface ArchitectureDiagramProps {
  summary: string;
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
  flowSteps: string[];
}

const LAYER_LABELS: Record<ArchitectureNode["layer"], string> = {
  client: "Client / Entry",
  server: "Application",
  worker: "Compute / Queue",
  data: "Persistence",
  external: "External / Hardware",
};

export function ArchitectureDiagram({
  summary,
  nodes,
  edges,
  flowSteps,
}: ArchitectureDiagramProps) {
  return (
    <div className="space-y-8">
      <p className="max-w-3xl text-base leading-relaxed text-text-secondary">
        {summary}
      </p>

      {/* Node topology grid */}
      <div className="border border-border-subtle bg-bg-secondary p-5 md:p-7">
        <div className="mb-5 flex items-center justify-between border-b border-border-hairline pb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted">
          <span>System Topology</span>
          <span>{nodes.length} Components</span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {nodes.map((node) => (
            <div
              key={node.id}
              className="flex flex-col justify-between border border-border-subtle bg-bg-primary p-4"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted">
                {LAYER_LABELS[node.layer]}
              </span>
              <div className="mt-3">
                <p className="text-base font-medium text-text-primary">
                  {node.label}
                </p>
                <p className="mt-1 font-mono text-[11px] leading-relaxed text-text-secondary">
                  {node.sublabel}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Data & control edges */}
        <div className="mt-6 border-t border-border-hairline pt-5">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">
            Interface &amp; Data Channels
          </p>
          <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
            {edges.map((edge) => {
              const fromNode = nodes.find((n) => n.id === edge.from);
              const toNode = nodes.find((n) => n.id === edge.to);
              return (
                <div
                  key={`${edge.from}-${edge.to}`}
                  className="flex flex-wrap items-center justify-between gap-2 border border-border-hairline bg-bg-primary px-3.5 py-2.5 font-mono text-[11px]"
                >
                  <span className="text-text-primary">
                    {fromNode?.label ?? edge.from} → {toNode?.label ?? edge.to}
                  </span>
                  <span className="text-text-secondary">{edge.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Sequential execution flow */}
      <div className="border-t border-border-hairline pt-6">
        <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted">
          Execution Flow
        </h4>
        <ol className="mt-4 space-y-3">
          {flowSteps.map((step) => (
            <li
              key={step}
              className="grid grid-cols-[1.25rem_1fr] items-baseline gap-3 border-b border-border-hairline pb-3 text-sm leading-relaxed text-text-secondary last:border-b-0"
            >
              <span aria-hidden="true" className="font-mono text-xs text-text-muted">
                —
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
