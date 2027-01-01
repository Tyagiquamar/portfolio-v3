export type ProjectStatus = "Production" | "Completed" | "Phase 1 / WIP" | "Experimental"
export type ProjectTrack = "Systems" | "Quant & DeFi" | "Full-Stack & AI"

export interface ProjectBenchmarks {
  summary: string
  environment: string
  command?: string
  rows: { metric: string; value: string; note?: string }[]
  sourceUrl?: string
}

export interface PortfolioProject {
  slug: string
  title: string
  track: ProjectTrack
  status: ProjectStatus
  summary: string
  tagline: string
  tech: string[]
  githubUrl: string
  liveUrl?: string
  liveLabel?: string
  featured: boolean
  image?: string
  architectureImage?: string
  overview: string
  problem: string
  architecture: string[]
  techChoices: { name: string; reason: string }[]
  implementation: string[]
  challenges: string[]
  tradeoffs: string[]
  testing: string
  benchmarks?: ProjectBenchmarks
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "durablego",
    title: "DurableGo",
    track: "Systems",
    status: "Completed",
    tagline: "Crash-safe durable workflow engine in Go backed by PostgreSQL",
    summary:
      "PostgreSQL-backed workflow engine implementing leases, monotonic fencing tokens, idempotent starts, retries, and crash recovery verified with SIGKILL failure scenes.",
    tech: ["Go", "PostgreSQL", "testcontainers", "Next.js", "Docker"],
    githubUrl: "https://github.com/Tyagiquamar/durablego",
    liveUrl: "https://durablego-dashboard.vercel.app",
    liveLabel: "Live dashboard",
    featured: true,
    image: "/images/durablego-dashboard.png",
    architectureImage: "/images/durablego-architecture.svg",
    overview:
      "DurableGo is a small, inspectable durable-workflow engine demonstrating how background execution stays safe when workers crash, stall, or race against reclaimed leases.",
    problem:
      "Background jobs are easy to enqueue and hard to finish correctly. Workers crash mid-flight, retries duplicate side effects, and a paused worker waking up after lease expiry can overwrite newer state.",
    architecture: [
      "Workflow state, activity dependencies, and claim leases are stored durably in PostgreSQL.",
      "Every activity claim attaches a lease owner and a monotonically increasing fencing token.",
      "Stale heartbeats, completions, and failures from superseded workers are rejected with HTTP 409.",
      "Idempotency keys scoped by namespace ensure duplicate workflow starts return the original workflow.",
      "A read-only Next.js operations dashboard displays execution state and distinguishes Demo vs. Live API responses honestly.",
    ],
    techChoices: [
      { name: "Go", reason: "Explicit error handling, predictable concurrency, and straightforward HTTP/DB tooling." },
      { name: "PostgreSQL", reason: "Transactional row-level locking makes lease reclamation and fencing atomic without adding external brokers." },
      { name: "testcontainers", reason: "Integration tests run against real PostgreSQL rather than mocks." },
    ],
    implementation: [
      "Implemented lease acquisition, renewal heartbeats, expiry reclamation, and fencing checks in SQL transactions.",
      "Built failure scenes that SIGKILL workers mid-execution and verify stale completion rejection via the API.",
      "Kept dashboard state honest: never substitutes fixture data when the live API is unavailable.",
    ],
    challenges: [
      "Preventing race conditions between worker heartbeats and scheduler lease reclamation.",
      "Designing failure demonstrations that prove fencing behavior reproducibly.",
    ],
    tradeoffs: [
      "Explicitly documents at-least-once activity execution rather than claiming impossible exactly-once side effects.",
      "Single PostgreSQL persistence keeps operations simple at the cost of lower peak throughput than a dedicated distributed log.",
    ],
    testing:
      "Unit tests and PostgreSQL-backed integration tests via testcontainers covering lease expiry, stale fencing token rejection (409), retries, and idempotent starts.",
    benchmarks: {
      summary: "Correctness & failure-recovery proof suite (no synthetic throughput claims published).",
      environment: "Runs locally with Docker + Go + testcontainers against real PostgreSQL.",
      command: "go test -race ./...",
      rows: [
        { metric: "Stale worker completion", value: "HTTP 409 Rejected", note: "Enforced by monotonic fencing token" },
        { metric: "Duplicate workflow start", value: "Idempotent return", note: "Scoped by namespace + idempotency key" },
        { metric: "SIGKILL mid-activity", value: "Reclaimed & resumed", note: "Expired lease re-queued by scheduler" },
      ],
      sourceUrl: "https://github.com/Tyagiquamar/durablego",
    },
  },
  {
    slug: "relaydb",
    title: "RelayDB",
    track: "Systems",
    status: "Completed",
    tagline: "PostgreSQL Change Data Capture (CDC) platform in Go",
    summary:
      "Logical replication CDC platform using PostgreSQL pgoutput WAL decoding with fenced checkpoints, replay controls, and honest dashboard state.",
    tech: ["Go", "PostgreSQL", "WAL / pgoutput", "Docker"],
    githubUrl: "https://github.com/Tyagiquamar/relaydb",
    liveUrl: "https://relaydb-dashboard.vercel.app",
    liveLabel: "Live dashboard",
    featured: true,
    image: "/images/relaydb-architecture.svg",
    architectureImage: "/images/relaydb-architecture.svg",
    overview:
      "RelayDB captures row-level changes directly from PostgreSQL's logical replication stream (pgoutput) and delivers them downstream with fenced consumer checkpoints.",
    problem:
      "Dual-writing to a database and a message broker leads to silent drift. Reading the Write-Ahead Log directly captures committed database mutations in order.",
    architecture: [
      "PostgreSQL logical replication slot streams changes via pgoutput.",
      "Go ingestion worker decodes WAL messages and persists fenced checkpoints.",
      "Consumer delivery surface supports replay and lag inspection.",
    ],
    techChoices: [
      { name: "Go", reason: "Strong standard library and clean streaming concurrency primitives." },
      { name: "pgoutput", reason: "Built-in PostgreSQL logical decoding plugin requiring no third-party DB extensions." },
    ],
    implementation: [
      "Handled WAL decoding, relation caching, and transaction boundary tracking.",
      "Persisted checkpoints safely so restarts resume cleanly without dropping committed events.",
    ],
    challenges: [
      "Maintaining capture invariants across disconnects and slot restarts.",
      "Avoiding premature LSN acknowledgment before downstream persistence succeeds.",
    ],
    tradeoffs: [
      "At-least-once ingestion semantics are documented explicitly; downstream consumers should handle idempotency.",
    ],
    testing:
      "Integration checks against PostgreSQL logical replication slots validating checkpoint advancement and replay.",
    benchmarks: {
      summary: "Correctness invariants validated via replication slot restart & replay checks.",
      environment: "PostgreSQL logical replication (wal_level=logical, pgoutput plugin).",
      command: "go test ./...",
      rows: [
        { metric: "LSN acknowledgment", value: "After persist", note: "Prevents premature checkpoint advance" },
        { metric: "Disconnect recovery", value: "Resume from checkpoint", note: "At-least-once delivery semantics" },
        { metric: "External DB extensions", value: "None required", note: "Uses built-in pgoutput decoder" },
      ],
      sourceUrl: "https://github.com/Tyagiquamar/relaydb",
    },
  },
  {
    slug: "oxidedock",
    title: "OxideDock",
    track: "Systems",
    status: "Phase 1 / WIP",
    tagline: "Native GPU-accelerated container desktop app in Rust (GPUI)",
    summary:
      "Lightweight container management UI built with Zed's GPUI framework and Bollard (Docker API), with no Electron, Chromium, or WebView.",
    tech: ["Rust", "GPUI", "Bollard", "Docker API"],
    githubUrl: "https://github.com/Tyagiquamar/oxidedock",
    featured: true,
    architectureImage: "/images/oxidedock-architecture.svg",
    overview:
      "OxideDock is a Phase 1 vertical slice for a native container desktop application powered by GPUI and the Docker/Podman-compatible engine API via Bollard.",
    problem:
      "Web-based container GUIs carry heavy memory footprints. OxideDock explores a native GPU-rendered alternative with a clean engine abstraction.",
    architecture: [
      "crates/oxidedock-core defines domain types, typed errors, and secret masking.",
      "crates/oxidedock-engine wraps Bollard with a background event watcher and periodic reconciliation.",
      "crates/oxidedock-desktop renders the native GPUI window.",
      "apps/oxidedock-cli provides a headless proof and smoke tool.",
    ],
    techChoices: [
      { name: "Rust + GPUI", reason: "Native rendering performance with zero WebView/Electron overhead." },
      { name: "Bollard", reason: "Async Docker API client respecting standard contexts, named pipes, and Unix sockets." },
    ],
    implementation: [
      "Implemented container listing and lifecycle actions (start, stop, restart, pause/unpause, remove).",
      "Coalesced live Docker event stream updates with periodic reconciliation.",
    ],
    challenges: [
      "Cross-toolchain Windows build setup requiring the Windows SDK shader compiler (`fxc.exe`) and `dlltool`.",
    ],
    tradeoffs: [
      "Currently Layer A (management-only over an existing engine); standalone WSL2 runtime mode is a future milestone.",
    ],
    testing:
      "Headless CLI smoke test (`oxidedock-cli -- smoke`) validates container lifecycle operations against a real engine, alongside Track A benchmarks against Docker Desktop.",
    benchmarks: {
      summary: "Track A measured comparison against Docker Desktop 4.102.0.247973 (same running Docker engine, management-only mode).",
      environment:
        "Windows 11 (10.0.26300), i3-1315U (6C/8T), 15.64 GiB RAM, Intel UHD, Balanced (AC). Built on GitHub Actions windows-latest (rustc 1.101.0, --release).",
      command: "cargo run -p oxidedock-cli -- smoke",
      rows: [
        { metric: "GUI frontend size", value: "14.79 MiB vs 419.82 MiB", note: "96.5% smaller" },
        { metric: "Window visible (warm med)", value: "73.64 ms (n=30) vs 687.53 ms (n=10)", note: "9.34x faster" },
        { metric: "Interactive (warm med)", value: "163.23 ms (n=30) vs 961.62 ms (n=10)", note: "5.89x faster" },
        { metric: "Idle working set (med)", value: "73.85 MiB (1 proc) vs 555.27 MiB (4 procs)", note: "86.7% lower" },
        { metric: "Idle private memory (med)", value: "68.52 MiB vs 376.06 MiB", note: "81.8% lower" },
        { metric: "Shutdown time (med)", value: "178.72 ms vs 11,042.78 ms", note: "Clean exit (0 lingering)" },
        { metric: "1,000-container RSS (opt)", value: "77.69 MiB vs 166.68 MiB baseline", note: "53.4% lower" },
      ],
      sourceUrl: "https://github.com/Tyagiquamar/oxidedock/blob/main/BENCHMARKS.md",
    },
  },
  {
    slug: "quantxecute",
    title: "QuantXecute",
    track: "Quant & DeFi",
    status: "Completed",
    tagline: "Real-time crypto futures trade-cost estimator in C++",
    summary:
      "Streams OKX Level 2 orderbook data over WebSockets in C++ to estimate slippage, market impact, and execution cost across order sizes.",
    tech: ["C++", "WebSockets", "Orderbook L2", "OKX API"],
    githubUrl: "https://github.com/Tyagiquamar/QuantXecute",
    liveUrl: "https://quantxecute-dashboard.vercel.app",
    liveLabel: "Live dashboard",
    featured: true,
    image: "/images/quantxecute-dashboard.png",
    architectureImage: "/images/quantxecute-architecture.svg",
    overview:
      "QuantXecute ingests live Level 2 orderbook snapshots and incremental updates from OKX over WebSocket and models expected trade execution costs.",
    problem:
      "Headline mid-price quotes underestimate execution cost for larger orders. Estimating true fill cost requires maintaining an accurate L2 book and walking price levels in real time.",
    architecture: [
      "WebSocket client subscribes to OKX L2 orderbook feed.",
      "Orderbook maintainer applies incremental price-level updates in C++.",
      "Cost estimator walks bids/asks to compute expected fill price, slippage, and fee impact.",
      "Dashboard visualizes orderbook depth and estimated cost breakdowns.",
    ],
    techChoices: [
      { name: "C++", reason: "Predictable memory layout and low overhead for orderbook updates and depth traversal." },
      { name: "WebSockets", reason: "Low-latency streaming updates without REST polling overhead." },
    ],
    implementation: [
      "Maintained sorted bid/ask price levels with incremental updates.",
      "Separated network ingestion from cost-estimation modeling.",
    ],
    challenges: [
      "Keeping the local L2 orderbook consistent across high-frequency incremental updates.",
      "Handling decimal precision and fee calculations cleanly.",
    ],
    tradeoffs: [
      "Focused on a single exchange venue (OKX) to keep the feed handler and book semantics simple and verifiable.",
      "Personal engineering project built for learning market-data and execution-cost modeling, not live trading.",
    ],
    testing:
      "Verified against live/recorded OKX L2 streams and edge cases in depth traversal.",
  },
  {
    slug: "parseflow-ai",
    title: "ParseFlow AI",
    track: "Full-Stack & AI",
    status: "Completed",
    tagline: "Document intake, compliance rules, and human review pipeline",
    summary:
      "Extracts invoices, POs, and receipts with character-accurate provenance, evaluates versioned compliance rules, and enforces multi-tenant RBAC.",
    tech: ["Next.js", "TypeScript", "Fastify", "PostgreSQL", "Backblaze B2", "Gemini"],
    githubUrl: "https://github.com/Tyagiquamar/parseflow-ai",
    liveUrl: "https://parseflow-ai.vercel.app",
    liveLabel: "Live app",
    featured: true,
    image: "/images/parseflow-review-workspace.png",
    overview:
      "ParseFlow AI provides an auditable document-processing pipeline with OCR/text extraction, schema-constrained LLM extraction, compliance rule evaluation, and human-in-the-loop review.",
    problem:
      "Letting an LLM silently approve financial documents is risky. Reviewers need provenance pointers back to the source text, deterministic rule evaluation, and an immutable audit log.",
    architecture: [
      "Next.js review console with side-by-side source provenance highlighting.",
      "Fastify backend executing extraction, validation, duplicate detection, and rule evaluation.",
      "PostgreSQL storing versioned rule sets, org-scoped rows, and immutable audit entries.",
      "S3-compatible object storage (MinIO / Backblaze B2) accessed via a hand-rolled SigV4 signer.",
    ],
    techChoices: [
      { name: "Fastify + PostgreSQL", reason: "Low-overhead Node API with strict relational modeling for versioned rules and audit history." },
      { name: "Heuristic fallback + Gemini", reason: "Deterministic offline provider keeps CI and demos reproducible without requiring API keys." },
      { name: "Hand-rolled SigV4", reason: "Avoids heavy cloud SDK dependencies at the object storage boundary." },
    ],
    implementation: [
      "Built field-level `{value, confidence, provenance}` extraction objects.",
      "Enforced org-scoped multi-tenancy and mirrored RBAC capability maps across server and UI.",
    ],
    challenges: [
      "Protecting extraction and policy-drafting paths against prompt injection.",
      "Guaranteeing cross-tenant isolation across document and audit endpoints.",
    ],
    tradeoffs: [
      "AI-drafted compliance rules stay inert until a human approves and activates a new rule set version.",
    ],
    testing:
      "36-document synthetic eval corpus plus Vitest unit and integration suites covering prompt injection and cross-tenant isolation.",
  },
  {
    slug: "supportpilot-ai",
    title: "SupportPilot AI",
    track: "Full-Stack & AI",
    status: "Completed",
    tagline: "Grounded AI support triage with human approval gates",
    summary:
      "Support ticket workspace with policy retrieval, traced agent drafting, injection safe mode, RBAC, and mandatory human approval gates.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "AI Agents"],
    githubUrl: "https://github.com/Tyagiquamar/supportpilot",
    liveUrl: "https://supportpilot.vercel.app",
    liveLabel: "Live app",
    featured: false,
    image: "/images/supportpilot-ticket-workspace.png",
    overview:
      "SupportPilot AI assists support teams by retrieving relevant policies, drafting grounded replies, and requiring explicit human approval before outbound actions.",
    problem:
      "Autonomous support bots risk hallucinated commitments or prompt-injection manipulation. SupportPilot separates drafting from sending with explicit safety gates.",
    architecture: [
      "Ticket workspace showing conversation context, retrieved policy excerpts, and confidence indicators.",
      "Injection safe mode flagging untrusted instructions inside incoming tickets.",
      "Approval gate preventing automated replies or actions from bypassing human sign-off.",
    ],
    techChoices: [
      { name: "TypeScript + Next.js", reason: "Shared validation schemas across ticket ingestion, drafting, and approval UI." },
    ],
    implementation: [
      "Implemented policy retrieval, grounded draft generation with post-checks, and role-based approval workflows.",
    ],
    challenges: [
      "Designing UI surfaces that clearly communicate injection risk without overwhelming operators.",
    ],
    tradeoffs: [
      "Deliberately omits automated financial rails (refunds/credits) from agent execution.",
    ],
    testing:
      "Evaluated against adversarial prompt-injection test tickets and RBAC permission boundaries.",
  },
  {
    slug: "liquidityforge",
    title: "LiquidityForge",
    track: "Quant & DeFi",
    status: "Phase 1 / WIP",
    tagline: "DeFi liquidity discovery, swap routing, and simulation monorepo",
    summary:
      "Multi-language monorepo combining a Rust/Axum quote engine, Fastify/Zod API gateway, Next.js trading terminal, and Foundry Solidity executor contracts.",
    tech: ["Rust", "Axum", "TypeScript", "Fastify", "Next.js", "Solidity", "Foundry", "Docker"],
    githubUrl: "https://github.com/Tyagiquamar/liquidityforge",
    featured: false,
    architectureImage: "/images/liquidityforge-architecture.svg",
    overview:
      "LiquidityForge is a portfolio-grade DeFi liquidity discovery, swap routing, and simulation monorepo structured cleanly around Docker Compose. Phase 1 runs end-to-end against deterministic offline pool fixtures labeled SYNTHETIC_DEMO (not live chain data).",
    problem:
      "Exploring swap routing across multi-hop pools requires keeping math correctness, API schema validation, and contract execution boundaries clean and reproducible without relying on flaky external RPC providers.",
    architecture: [
      "fixtures/demo_snapshot.json provides deterministic offline pool state.",
      "crates/ (Rust workspace: math, state, routing, engine) serves quotes over HTTP via Axum.",
      "apps/api (Fastify + Zod) exposes the public HTTP gateway with shared TypeScript schemas.",
      "apps/web (Next.js) renders the landing page and trading terminal.",
      "contracts/ holds Foundry executor contracts and Solidity tests.",
      "packages/shared-types and packages/sdk share Zod contracts and client helpers.",
    ],
    techChoices: [
      { name: "Rust / Axum", reason: "Predictable numeric handling and strict typing for routing and quote computation." },
      { name: "Fastify + Zod", reason: "Runtime validation at the public API boundary shared with the UI and SDK." },
      { name: "Foundry", reason: "Fast, scriptable Solidity contract testing inside Docker." },
      { name: "Docker Compose", reason: "Single-command reproducible build and test profiles for Rust, TypeScript, and Solidity." },
    ],
    implementation: [
      "Separated routing math, pool state, and HTTP serving into dedicated Rust workspace crates.",
      "Exposed POST /v1/quote accepting token_in, token_out, amount_in, and max_hops.",
      "Marked demo snapshots explicitly as SYNTHETIC_DEMO so simulated data is never confused with live chain liquidity.",
    ],
    challenges: [
      "Coordinating Rust, Node/TypeScript, and Foundry toolchains cleanly without requiring local host installs.",
      "Keeping request and response contracts consistent across Rust structs, Zod schemas, and the web terminal.",
    ],
    tradeoffs: [
      "Live Viem ingestion, Uniswap V3 math, split routing, Anvil simulation, and gRPC remain on the roadmap and are intentionally not claimed as implemented.",
      "In-memory fixture state trades live market freshness for deterministic reproducibility.",
    ],
    testing:
      "Dedicated Docker test profiles execute Rust crate tests (`rust-test`), TypeScript tests (`ts-test`), and Foundry contract tests (`contracts-test`).",
  },
]
