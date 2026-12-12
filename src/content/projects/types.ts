export type FeatureStatus = "implemented" | "experimental" | "planned";

export interface ProjectFeature {
  title: string;
  detail: string;
  status: FeatureStatus;
}

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  layer: "client" | "server" | "data" | "worker" | "external";
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label: string;
}

export interface DatabaseTableSpec {
  name: string;
  purpose: string;
  keyColumns: string[];
  indexes?: string[];
}

export interface EngineeringDecision {
  decision: string;
  rationale: string;
  tradeoff: string;
}

export interface TechnicalChallenge {
  challenge: string;
  rootCause: string;
  solution: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectCaseStudy {
  slug: string;
  number: string;
  title: string;
  category: string;
  shortDescription: string;
  status: {
    label: string;
    state: "completed" | "active" | "experimental";
    summary: string;
  };
  links: {
    github?: string;
    live?: string;
  };
  featuredStack: string[];
  keyAreas: string[];
  bentoVariant: "invoiceforge" | "pixora" | "tinylitgpt" | "bmo";
  overview: string;
  problemAndMotivation: string[];
  goals: string[];
  features: ProjectFeature[];
  stackGroups: {
    layer: string;
    items: string[];
  }[];
  architecture: {
    summary: string;
    nodes: ArchitectureNode[];
    edges: ArchitectureEdge[];
    flowSteps: string[];
  };
  databaseDesign?: {
    engine: string;
    summary: string;
    tables: DatabaseTableSpec[];
  };
  engineeringDecisions: EngineeringDecision[];
  challengesAndSolutions: TechnicalChallenge[];
  screenshots: ProjectScreenshot[];
}
