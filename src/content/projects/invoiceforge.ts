import type { ProjectCaseStudy } from "./types";

export const invoiceForgeProject: ProjectCaseStudy = {
  slug: "invoiceforge",
  number: "01",
  title: "InvoiceForge",
  category: "SaaS / Full-stack Development",
  shortDescription:
    "Multi-currency SaaS invoicing platform with server-rendered Unicode PDFs, encrypted multi-gateway payouts, recurring billing, and Redis/BullMQ background delivery.",
  status: {
    label: "Public Beta (v2.1)",
    state: "active",
    summary:
      "Deployed web application and Express API with versioned PostgreSQL migrations, CI pipeline, and Render deployment blueprint.",
  },
  links: {
    github: "https://github.com/faheem-mukri/InvoiceForge",
    live: "https://invoice-forge-pi.vercel.app/",
  },
  featuredStack: [
    "Next.js",
    "Node.js",
    "Express.js",
    "PostgreSQL",
    "Redis",
    "BullMQ",
    "Stripe",
    "PDFKit",
  ],
  keyAreas: [
    "Invoice management",
    "PDF generation",
    "Authentication",
    "Payment integrations",
    "Background processing",
    "Database design",
    "Revenue analytics",
  ],
  bentoVariant: "invoiceforge",
  overview:
    "InvoiceForge is a full-stack invoicing system built for freelancers and small teams to issue itemized product or service invoices, generate branded Unicode PDFs with embedded UPI QR codes, automate recurring retainers, and reconcile payments across multiple gateways.",
  problemAndMotivation: [
    "Freelancers and small studios working across borders frequently juggle spreadsheets, static PDF templates, and disconnected payment links when billing clients in USD, EUR, GBP, or INR.",
    "Most lightweight invoice tools either force floating-point currency math, lock custom branding and multi-gateway payouts behind expensive tiers, or fail to preserve historical client snapshots once a client profile changes.",
  ],
  goals: [
    "Store and compute all monetary values in integer minor units (cents/paise) to eliminate floating-point rounding drift.",
    "Preserve immutable invoice history using denormalized client snapshots at invoice creation time.",
    "Decouple slow PDF rendering and transactional email delivery via Redis and BullMQ while keeping local development friction-free.",
    "Support bring-your-own credentials for Stripe, Razorpay, PayPal Business, Wise, and UPI QR codes with AES-256-GCM encryption at rest.",
  ],
  features: [
    {
      title: "Live Invoice Editor & Guest PDF Builder",
      detail:
        "Itemized line items, percentage/fixed discounts, GST/VAT/Sales/Custom taxes, shipping/handling, and an account-free /guest live builder.",
      status: "implemented",
    },
    {
      title: "Unicode PDFKit Engine & UPI QR Codes",
      detail:
        "Server-rendered PDFs using embedded NotoSans fonts for ₹, €, £, $, ¥ symbols, custom brand accent colors, business logos, and scannable UPI QR blocks.",
      status: "implemented",
    },
    {
      title: "Multi-Gateway Checkout & Verified Webhooks",
      detail:
        "Owner-initiated checkout sessions for Stripe, Razorpay, and PayPal Business with raw-body HMAC/signature verification before JSON parsing.",
      status: "implemented",
    },
    {
      title: "BullMQ Email & Payment Notification Queues",
      detail:
        "Asynchronous PDF email delivery and payment receipt notifications with exponential backoff (4 retries) and deduplicated job IDs.",
      status: "implemented",
    },
    {
      title: "Recurring Retainers & Daily Maintenance Cron",
      detail:
        "Weekly, monthly, and quarterly recurring schedules alongside automated overdue marking, 7-day cooldown payment reminders, and 30-day soft-delete purges.",
      status: "implemented",
    },
    {
      title: "First-Party Auth, TOTP 2FA & Isolated /ops Monitor",
      detail:
        "HttpOnly JWT access/refresh cookie rotation with token_version revocation, Google Sign-In, TOTP 2FA, and an isolated server-side /ops dashboard.",
      status: "implemented",
    },
    {
      title: "4-Sheet Accounting Exports",
      detail:
        "Multi-currency normalized revenue analytics (billed vs. collected, overdue aging, top clients) with Excel (.xlsx) and CSV exports.",
      status: "implemented",
    },
  ],
  stackGroups: [
    {
      layer: "Frontend",
      items: ["Next.js 16 (App Router)", "React 19", "Tailwind CSS", "Radix UI", "Lucide React"],
    },
    {
      layer: "Backend & Workers",
      items: ["Node.js 20+", "Express 5", "BullMQ", "PDFKit", "ExcelJS", "QRCode", "otplib"],
    },
    {
      layer: "Data & Cache",
      items: ["PostgreSQL 14+", "Redis (ioredis)", "Versioned SQL Migrations"],
    },
    {
      layer: "Payments & Security",
      items: ["Stripe", "Razorpay", "PayPal Business", "Wise", "AES-256-GCM", "Helmet"],
    },
    {
      layer: "Testing & Infra",
      items: ["Vitest", "Supertest", "Playwright", "GitHub Actions", "Vercel", "Render"],
    },
  ],
  architecture: {
    summary:
      "The Next.js frontend proxies API traffic through a same-origin /api/* rewrite to keep HttpOnly authentication cookies first-party. The Express 5 API handles transactional PostgreSQL writes, raw-body payment webhooks, and enqueues email/PDF jobs onto Redis/BullMQ for a dedicated worker process—falling back cleanly inline when Redis is unconfigured.",
    nodes: [
      {
        id: "client",
        label: "Next.js 16 Client",
        sublabel: "App Router · /api/* Proxy · CSP",
        layer: "client",
      },
      {
        id: "api",
        label: "Express 5 REST API",
        sublabel: "Auth · Invoices · Webhooks · PDFKit",
        layer: "server",
      },
      {
        id: "pg",
        label: "PostgreSQL 14+",
        sublabel: "Minor-unit Ledger · Migrations",
        layer: "data",
      },
      {
        id: "redis",
        label: "Redis + BullMQ",
        sublabel: "Queues · Rate Limits · FX Cache",
        layer: "worker",
      },
      {
        id: "worker",
        label: "Worker & Daily Cron",
        sublabel: "src/worker.js · Reminders · Recurring",
        layer: "worker",
      },
      {
        id: "gateways",
        label: "External Gateways & Mail",
        sublabel: "Stripe · Razorpay · PayPal · Brevo/Resend",
        layer: "external",
      },
    ],
    edges: [
      { from: "client", to: "api", label: "Same-origin /api/* + HttpOnly JWT" },
      { from: "api", to: "pg", label: "Parameterized SQL & Transactions" },
      { from: "api", to: "redis", label: "Enqueue jobs & rate-limit state" },
      { from: "redis", to: "worker", label: "4-attempt exponential backoff" },
      { from: "api", to: "gateways", label: "Checkout sessions & HMAC webhooks" },
      { from: "worker", to: "gateways", label: "PDF attachments via Brevo/Resend/SMTP" },
    ],
    flowSteps: [
      "Browser submits invoice payload to /api/invoices; Next.js proxies the request to Express 5 with HttpOnly access/refresh cookies intact.",
      "Pricing utilities compute subtotal, discounts, taxes, and total strictly in integer minor units before persisting invoices and invoice_items inside a database transaction.",
      "When sending an invoice, the API either pushes a job onto BullMQ (invoice-emails queue) or runs inline delivery if REDIS_URL is omitted.",
      "The dedicated worker renders the PDF via PDFKit (with embedded NotoSans fonts and optional UPI QR) and dispatches it through Brevo, Resend, or SMTP.",
      "External payment webhooks hit /webhooks before express.json() so raw payload signatures can be verified before settling the invoice and triggering deduplicated notification jobs.",
    ],
  },
  databaseDesign: {
    engine: "PostgreSQL 14+ (versioned SQL migrations)",
    summary:
      "Declarative schema using UUID primary keys, strict CHECK constraints on invoice/payment states, partial indexes for active records and overdue sweeps, and integer minor-unit columns for financial integrity.",
    tables: [
      {
        name: "users & business_profiles",
        purpose:
          "Authentication identity, token_version for refresh revocation, TOTP secrets, and per-user business branding (logos stored in DB as base64 + MIME to survive ephemeral hosting).",
        keyColumns: [
          "id (UUID PK)",
          "token_version (INT)",
          "default_currency",
          "invoice_prefix / counter",
          "brand_color",
        ],
        indexes: ["idx_users_deleted_at"],
      },
      {
        name: "invoices & invoice_items",
        purpose:
          "Core billing ledger storing denormalized client snapshots alongside integer-cent totals (subtotal, discount_amount, tax_amount, total_amount) and status lifecycle.",
        keyColumns: [
          "id (UUID PK)",
          "user_id + invoice_number (UNIQUE)",
          "status (DRAFT|SENT|PAID|OVERDUE|CANCELLED)",
          "total_amount (INT)",
          "due_date",
        ],
        indexes: [
          "idx_invoices_user_status",
          "idx_invoices_overdue_due (partial WHERE status='SENT')",
          "idx_invoice_items_invoice_id",
        ],
      },
      {
        name: "payments & payment_settings",
        purpose:
          "Encrypted multi-gateway credentials (AES-256-GCM) and settled payment records enforcing one payment record per invoice with unique provider_payment_id.",
        keyColumns: [
          "invoice_id (UUID UNIQUE FK)",
          "provider (STRIPE|RAZORPAY|PAYPAL|WISE|MANUAL)",
          "provider_payment_id (UNIQUE)",
          "amount (INT)",
        ],
        indexes: ["idx_payments_provider_payment_id", "idx_payments_user_created"],
      },
      {
        name: "recurring_invoices & audit_log",
        purpose:
          "Retainer templates stored as JSONB with next_run_at scheduling, paired with an immutable audit_log enforcing a 7-day reminder cooldown.",
        keyColumns: [
          "frequency (WEEKLY|MONTHLY|QUARTERLY)",
          "next_run_at (DATE)",
          "entity_type / entity_id",
          "metadata (JSONB)",
        ],
        indexes: ["idx_recurring_due (partial)", "idx_audit_log_entity"],
      },
    ],
  },
  engineeringDecisions: [
    {
      decision: "Integer minor-unit storage instead of DECIMAL/float arithmetic",
      rationale:
        "Floating-point math introduces rounding errors across tax calculations, line-item discounts, and multi-currency aggregation.",
      tradeoff:
        "Requires explicit conversion helpers at API/UI boundaries and awareness of zero-decimal currencies, but guarantees deterministic ledger totals.",
    },
    {
      decision: "Optional Redis + BullMQ with graceful inline fallback",
      rationale:
        "Production deployments benefit from retryable background email/PDF queues and distributed rate limiting, while local setups or constrained environments shouldn't break without Redis.",
      tradeoff:
        "Maintains two execution paths in emailQueue.js, though both invoke the exact same deliverInvoiceEmailNow service function.",
    },
    {
      decision: "Storing business logos in PostgreSQL rather than local disk",
      rationale:
        "Platform-as-a-Service hosts like Render use ephemeral filesystems where uploaded files vanish on every redeploy.",
      tradeoff:
        "Slightly larger row sizes in business_profiles compared to object storage, easily bounded by upload validation and avoids extra S3 dependencies for V1.",
    },
  ],
  challengesAndSolutions: [
    {
      challenge: "Cross-origin cookie authentication blocked by modern browsers",
      rootCause:
        "Hosting the Next.js frontend on Vercel and Express API on Render causes browsers to treat HttpOnly JWT cookies as third-party cookies.",
      solution:
        "Configured a Next.js same-origin /api/* rewrite proxy so auth cookies remain strictly first-party, paired with token_version rotation on refresh.",
    },
    {
      challenge: "Webhook HMAC signature verification failing after JSON middleware",
      rootCause:
        "Parsing request bodies with express.json() mutates raw byte formatting needed to verify Stripe and Razorpay webhook signatures.",
      solution:
        "Mounted /webhooks before express.json() in app.js so signature verification reads the exact raw Buffer payload.",
    },
    {
      challenge: "Currency symbols rendering as missing glyphs in generated PDFs",
      rootCause:
        "Standard PDFKit built-in fonts lack full Unicode coverage for symbols like ₹ (INR) and € across international invoices.",
      solution:
        "Embedded NotoSans font assets directly in the backend PDF renderer so multi-currency symbols render reliably across all OS PDF viewers.",
    },
  ],
  screenshots: [
    {
      src: "/images/projects/invoiceforge-home.png",
      alt: "InvoiceForge web application landing view and interactive dashboard preview",
      caption: "InvoiceForge landing hero and live billing dashboard metrics overview.",
    },
    {
      src: "/images/projects/invoiceforge-builder.png",
      alt: "InvoiceForge live guest invoice editor and split-pane PDF preview",
      caption: "Split-pane invoice creation interface with real-time document preview (/guest).",
    },
  ],
};
