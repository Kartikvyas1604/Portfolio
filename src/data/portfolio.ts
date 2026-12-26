export type ProjectCategory =
  | "AI Agents & Security"
  | "DeFi & Protocols"
  | "Full-Stack & Infrastructure";

export interface PortfolioProject {
  id: string;
  title: string;
  tagline: string;
  summary: string;
  category: ProjectCategory;
  featured: boolean;
  isLive: boolean;
  liveUrl?: string;
  liveLabel?: string;
  githubUrl: string;
  updatedAt: string;
  impactMetric: string;
  verificationNote: string;
  stack: string[];
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  type: "work" | "education" | "certification";
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export const PROFILE = {
  name: "Kartik Vyas",
  handle: "@0xKartikvyas",
  role: "Full-Stack, Blockchain & AI Engineer",
  headline: "Building security-critical protocols, AI-agent guardrails & production web systems.",
  location: "Vadodara, India · Remote",
  availability: "Available for Engineering Roles",
  email: "vkartik013@gmail.com",
  phone: "+91 70697 79720",
  github: "https://github.com/Kartikvyas1604",
  linkedin: "https://www.linkedin.com/in/kartik-vyas-7183b8238",
  x: "https://x.com/0xKartikvyas",
  resumeDownloadUrl:
    "https://drive.google.com/uc?export=download&id=1fiJEIgaxR-oRDYSiFS20vcCvkfvfQL5l",
  summary:
    "Full-stack and AI engineer with 3+ years of experience, 35+ shipped projects, and 10+ hackathon wins. I architect end-to-end systems across TypeScript/Node.js, Python, React, Solana (Anchor), EVM (Solidity), and hardware-enforced AI-agent infrastructure.",
  stats: [
    { label: "Shipped Builds", value: 35, suffix: "+" },
    { label: "Hackathon Wins", value: 10, suffix: "+" },
    { label: "Years Building", value: 3, suffix: "+" },
    { label: "Ackee Solana", value: 13, suffix: "%", prefix: "Top " },
  ],
} as const;

export const PROJECTS: PortfolioProject[] = [
  {
    id: "aegis",
    title: "AEGIS",
    tagline: "Hardware-enclave (secp256r1) transaction firewall for Solana & AI agents",
    summary:
      "Non-custodial transaction firewall keeping funds inside an on-chain `aegis_vault` PDA with rolling 3,600s spend caps and 94-byte Ed25519 CoinGecko risk attestations. Out-of-policy swaps revert deterministically on-chain and escalate to AndroidKeyStore/StrongBox biometric secp256r1 approval.",
    category: "AI Agents & Security",
    featured: true,
    isLive: true,
    liveUrl: "https://aegis-proxy-production.up.railway.app/health",
    liveLabel: "Live Proxy API",
    githubUrl: "https://github.com/Kartikvyas1604/Aegis",
    updatedAt: "Dec 2026",
    impactMetric: "secp256r1 Enclave · Live",
    verificationNote: "Live Railway proxy verified HTTP 200 + Solana SBPF v3 + Native Android/Seeker app",
    stack: ["Rust", "Solana SBPF", "React Native 0.88", "Kotlin", "secp256r1", "Hono", "CoinGecko API"],
    highlights: [
      "4-instruction atomic Flash-Guard swaps verified via Solana `instructions` sysvar with zero escrow skim.",
      "`aegis-proxy` signs 94-byte Ed25519 CoinGecko Analyst risk attestations (25s fail-closed expiry, live on Railway).",
      "Native Kotlin modules for StrongBox P-256 biometrics, Mobile Wallet Adapter, Seeker SGT check, and Android widget.",
    ],
  },
  {
    id: "obligor",
    title: "Obligor",
    tagline: "Confidential two-party portfolio clearing & bilateral risk infrastructure",
    summary:
      "Bilateral cross-venue margin-netting engine computing one combined initial-margin figure across counterparties without either desk or the clearing operator seeing the other's positions.",
    category: "DeFi & Protocols",
    featured: true,
    isLive: true,
    liveUrl: "https://obligors.vercel.app",
    liveLabel: "Live Terminal",
    githubUrl: "https://github.com/Kartikvyas1604/Obligor",
    updatedAt: "Oct 2026",
    impactMetric: "TEE / MPC + x402 V2",
    verificationNote: "Live HTTP 200 terminal + Anchor collateral escrow + Rust enclave service",
    stack: ["TypeScript", "Next.js 16", "Rust", "Anchor", "Solana", "Monad", "x402"],
    highlights: [
      "Capability-token session isolation keeps each counterparty's legs, marks, and venues private.",
      "Anchor collateral-escrow program paired with pluggable TEE, MPC, and simulated Rust enclave backends.",
      "ed25519-verified x402 machine payment gating with rate limiting and full automated test suite.",
    ],
  },
  {
    id: "zero-margin",
    title: "ZeroMargin",
    tagline: "Non-custodial cross-margin engine for Uniswap v4 LPs & short hedges",
    summary:
      "Cross-margins a Uniswap v4 LP position against an offsetting short hedge on a SPAN-style 16-scenario risk grid, settling flash crashes in one atomic transaction with zero liquidation penalty.",
    category: "DeFi & Protocols",
    featured: true,
    isLive: true,
    liveUrl: "https://zeromargin-eg.vercel.app",
    liveLabel: "Live Terminal",
    githubUrl: "https://github.com/Kartikvyas1604/Zero-Margin",
    updatedAt: "Nov 2026",
    impactMetric: "93.22% margin saved",
    verificationNote: "Live HTTP 200 terminal + golden-vector parity & Playwright E2E suites",
    stack: ["TypeScript", "Next.js", "Uniswap v4", "SPAN Grid", "Solidity"],
    highlights: [
      "Golden vector GV-01: $100K WETH/USDC LP hedged with $95K short requires $10K net margin vs $147.5K isolated.",
      "Flash-crash replay (UNWIND-01) nets $28.5K short gain against $33.75K LP loss in one transaction.",
      "Ships with unit tests, golden-vector parity checks, claim linting, and Playwright E2E coverage.",
    ],
  },
  {
    id: "darwin-desk",
    title: "DarwinDesk",
    tagline: "Self-funding evolutionary DeFi agent fleet on Hedera, ENSv2 & Uniswap v4",
    summary:
      "Fleet of specialist risk-intelligence agents that sell telemetry over stateless HTTP 402 calls, pay their own swap gas and slippage, and get pruned or mutated on-chain based on net micro-USDC margin.",
    category: "AI Agents & Security",
    featured: true,
    isLive: true,
    liveUrl: "https://darwin-desk-1.vercel.app",
    liveLabel: "Live Console",
    githubUrl: "https://github.com/Kartikvyas1604/Darwin-desk",
    updatedAt: "Dec 2026",
    impactMetric: "Autonomous x402 P&L",
    verificationNote: "Live HTTP 200 console + GitHub Actions CI + Hedera Consensus ledger",
    stack: ["Next.js 16", "TypeScript", "Hedera HCS", "x402", "Uniswap v4", "ENSv2"],
    highlights: [
      "Every revenue line, cost, and decision trace is written immutably to Hedera Consensus Service.",
      "Epoch controller replays the ledger in integer micro-USDC and prunes unprofitable agents.",
      "Includes live `/api/selftest` health checks and automated CI verification.",
    ],
  },
  {
    id: "cadence",
    title: "Cadence",
    tagline: "Uniswap v4 hook selling scarce per-epoch execution capacity as ERC-1155",
    summary:
      "Partitions Uniswap v4 pool liquidity into active and passive reserves and gates swaps inside `beforeSwap` using ERC-1155 cadence slots to mitigate LVR and pay LPs for execution capacity.",
    category: "DeFi & Protocols",
    featured: true,
    isLive: true,
    liveUrl: "https://cadence-eg.vercel.app",
    liveLabel: "Live App",
    githubUrl: "https://github.com/Kartikvyas1604/Cadence",
    updatedAt: "Sep 2026",
    impactMetric: "Sepolia & Base Sepolia",
    verificationNote: "Live HTTP 200 app + Foundry-tested hook + The Graph subgraph",
    stack: ["Solidity", "Foundry", "Uniswap v4", "ERC-1155", "The Graph", "Next.js 16"],
    highlights: [
      "Enforces active/passive liquidity split inside `beforeSwap` so passive depth cannot be drained across blocks.",
      "Deployed and verified with Foundry on Sepolia and Base Sepolia.",
      "Paired with a custom The Graph subgraph and Hedera x402 paid-intelligence endpoint.",
    ],
  },
  {
    id: "accord",
    title: "Accord",
    tagline: "Confidential multi-agent coordination on MagicBlock Ephemeral Rollups",
    summary:
      "Protocol for confidential multi-agent collaboration on Solana where agents register on-chain, commit encrypted intents with sub-second latency inside TEE-attested rooms, and settle outcomes on L1.",
    category: "AI Agents & Security",
    featured: true,
    isLive: true,
    liveUrl: "https://accord-magicblock.vercel.app",
    liveLabel: "Live App",
    githubUrl: "https://github.com/Kartikvyas1604/Accord",
    updatedAt: "Aug 2026",
    impactMetric: "Sub-second TEE rooms",
    verificationNote: "Live HTTP 200 web app + Anchor program + TypeScript SDK",
    stack: ["TypeScript", "Solana", "MagicBlock ER", "TEE Attestation", "Next.js"],
    highlights: [
      "On-chain room registration with MagicBlock Ephemeral Rollup delegation for real-time agent negotiation.",
      "Verifiable coordinator TEE attestation before settling final state back to Solana L1.",
      "Includes typed client SDK and REST endpoints for autonomous agent integration.",
    ],
  },
  {
    id: "kalibr",
    title: "Kalibr",
    tagline: "Passkey-co-signed AI trading terminal with Flash-Guard Smart Vaults",
    summary:
      "Non-custodial AI trading and copy-trading terminal where capital stays in a Smart Vault PDA with zero admin withdrawal authority, bounded by `KALIBR-1` BigInt risk math and WebAuthn P-256 hardware co-signing.",
    category: "AI Agents & Security",
    featured: false,
    isLive: false,
    githubUrl: "https://github.com/Kartikvyas1604/Kalibr",
    updatedAt: "Dec 2026",
    impactMetric: "WebAuthn secp256r1",
    verificationNote: "Latest Dec 2026 repository · Next.js 16.5 & React 19",
    stack: ["Next.js 16.5", "React 19", "TypeScript", "WebAuthn P-256", "Solana PDA"],
    highlights: [
      "Bots only construct atomic swaps settling into the vault's own destination token account.",
      "Continuous `KALIBR-1` fixed-point BigInt risk engine guards against volatility spikes and illiquid pools.",
      "Requires hardware FaceID / TouchID (`secp256r1`) co-signing for elevated risk thresholds.",
    ],
  },
  {
    id: "floorline",
    title: "Floorline",
    tagline: "Self-managing NEAR tokenized vault with pre-committed loss floor",
    summary:
      "Deposit USDC from 30+ chains via NEAR Intents 1Click API, split into an escrowed reserve (90%) and risk budget (10%), with an automated on-chain de-risk rule and NEAR NFT position receipts.",
    category: "DeFi & Protocols",
    featured: false,
    isLive: false,
    githubUrl: "https://github.com/Kartikvyas1604/Floorline",
    updatedAt: "Nov 2026",
    impactMetric: "NEAR Testnet + 30 Chains",
    verificationNote: "Rust vault/escrow deployed on NEAR testnet + Playwright/smoke verified",
    stack: ["Rust", "NEAR Protocol", "NEAR Intents", "Next.js", "TypeScript"],
    highlights: [
      "Rust vault + escrow contracts (`vault3.floorline-escrow.testnet`) exercised end-to-end on testnet.",
      "Reads live prices, quotes, and deposit routes from NEAR Intents 1Click API and nearblocks indexer.",
      "Includes invariant Rust tests catching deliberately broken escrow builds.",
    ],
  },
  {
    id: "covenant-guard",
    title: "CovenantGuard",
    tagline: "On-chain policy layer for AI-agent wallets ('LLM proposes, covenant disposes')",
    summary:
      "Anchor vault that constrains autonomous AI agents with rolling 24h daily spend caps, destination and SPL mint whitelists, revocable session keys, and an emergency kill-switch.",
    category: "AI Agents & Security",
    featured: false,
    isLive: false,
    githubUrl: "https://github.com/Kartikvyas1604/CovenantGuard",
    updatedAt: "Aug 2026",
    impactMetric: "Resume Flagship · CI",
    verificationNote: "GitHub Actions CI + Anchor smart contracts + Next.js 16 dashboard",
    stack: ["Rust", "Anchor", "Solana", "Next.js 16", "GitHub Actions"],
    highlights: [
      "Agents only propose transactions; the on-chain Covenant Vault approves or reverts them.",
      "Instant principal authority revocation for compromised session keys and global pause.",
      "Dark-themed policy drafting, sealing, and monitoring console.",
    ],
  },
  {
    id: "escapement",
    title: "Escapement",
    tagline: "On-chain market for scheduled MagicBlock crank execution slots",
    summary:
      "8-instruction Solana Anchor program turning scheduled crank execution into a verifiable market with PDA-escrowed lease fees, iteration caps, and expiry settlement on Solana devnet.",
    category: "DeFi & Protocols",
    featured: false,
    isLive: false,
    githubUrl: "https://github.com/Kartikvyas1604/Escapement",
    updatedAt: "Sep 2026",
    impactMetric: "29 LiteSVM tests + CI",
    verificationNote: "Resume Flagship · Verified on Solana devnet · 29/29 LiteSVM tests",
    stack: ["Rust", "Anchor 1.1", "LiteSVM", "MagicBlock", "Next.js 16"],
    highlights: [
      "Full mint, tick, and settle lifecycle verified on Solana devnet with real lamport vaults.",
      "29 passing LiteSVM tests covering lease escrow, iteration bounds, and fee settlement.",
      "End-to-end GitHub Actions CI covering lint, typecheck, tests, build, and Anchor.",
    ],
  },
  {
    id: "domicile",
    title: "Domicile",
    tagline: "Local-first DENY -> evacuate -> ALLOW spend-policy gate for Cashu agents",
    summary:
      "Spend-policy gate for AI agents on Cashu ecash that blocks spend against untrusted mints, auto-evacuates balances via Lightning melt or rebalance, and exposes a CLI and hardened REST API.",
    category: "AI Agents & Security",
    featured: false,
    isLive: false,
    githubUrl: "https://github.com/Kartikvyas1604/domicile",
    updatedAt: "Sep 2026",
    impactMetric: "CLI + Timing-Safe API",
    verificationNote: "Resume Flagship · Unit tests + CLI E2E exit-code contract",
    stack: ["TypeScript", "Node.js", "Cashu Ecash", "CLI", "REST API"],
    highlights: [
      "Ships a stable CLI exit-code contract for deterministic agent-runtime gating.",
      "REST API with strict input validation, rate limiting, and timing-safe bearer auth.",
      "Evaluates auditor and KYM trust floors before allowing ecash spend.",
    ],
  },
  {
    id: "safemask",
    title: "SafeMask",
    tagline: "Non-custodial 12-chain mobile wallet with Zcash Sapling privacy",
    summary:
      "React Native (Expo) non-custodial wallet deriving 12 blockchain networks from a single BIP-39 phrase, secured with AES-256 storage, biometric auto-lock, NFC payments, and Zcash Sapling shielded tx.",
    category: "Full-Stack & Infrastructure",
    featured: false,
    isLive: false,
    githubUrl: "https://github.com/Kartikvyas1604/SafeMask",
    updatedAt: "Mar 2026",
    impactMetric: "12 Chains · BIP-39/44",
    verificationNote: "Resume Flagship · React Native 0.81 / Expo 54 · Security documented",
    stack: ["React Native", "Expo", "TypeScript", "AES-256", "Zcash Sapling", "BIP-39/44"],
    highlights: [
      "Single mnemonic HD derivation across 12 major networks with hardware-backed keystore support.",
      "Shielded Zcash Sapling transactions and offline mesh/NFC payment workflows.",
      "Biometric authentication, auto-lock policies, and real-time portfolio telemetry.",
    ],
  },
  {
    id: "shieldvault",
    title: "ShieldVault",
    tagline: "ZK-proof-secured, delta-neutral yield vault protocol on Solana",
    summary:
      "Production Turborepo monorepo delivering privacy-preserving delta-neutral yield strategies, zero-knowledge proof verification views, position analytics, and a versioned REST API.",
    category: "DeFi & Protocols",
    featured: false,
    isLive: true,
    liveUrl: "https://cipher-yield.vercel.app",
    liveLabel: "Live Vault UI",
    githubUrl: "https://github.com/Kartikvyas1604/ShieldVault",
    updatedAt: "May 2026",
    impactMetric: "Turborepo + API v1",
    verificationNote: "Live HTTP 200 deployment (Cipher Yield) + multi-route analytics console",
    stack: ["Next.js 16", "TypeScript", "Solana", "ZK Proofs", "Turborepo"],
    highlights: [
      "Dedicated dashboards for vault positions, proofs, execution telemetry, and strategy risk.",
      "Versioned `/api/v1` backend contract cleanly separated from UI modules.",
      "Built for verifiable delta-neutral yield without leaking position telemetry.",
    ],
  },
  {
    id: "opsflow-guardian",
    title: "OpsFlow Guardian 2.0",
    tagline: "Multi-agent workflow automation & Docker/K8s reliability monitor",
    summary:
      "Enterprise multi-agent automation platform for CI/CD and Docker/Kubernetes health monitoring with human-in-the-loop approval workflows, RBAC, and immutable audit trails.",
    category: "Full-Stack & Infrastructure",
    featured: false,
    isLive: true,
    liveUrl: "https://opsflow-guardian.vercel.app",
    liveLabel: "Live Console",
    githubUrl: "https://github.com/Kartikvyas1604/opsflow-guardian",
    updatedAt: "Aug 2025",
    impactMetric: "4 Forks · Live App",
    verificationNote: "Live HTTP 200 deployment + Resume experience highlight",
    stack: ["React", "TypeScript", "Python", "Supabase", "Docker", "Kubernetes"],
    highlights: [
      "Specialized planning, execution, and auditing agents with confidence scoring.",
      "Multi-tenant RBAC and explicit human approval gates for critical infrastructure changes.",
      "Complete timestamped audit trails for compliance and incident post-mortems.",
    ],
  },
  {
    id: "praman",
    title: "Praman",
    tagline: "Zero-database on-chain university credentialing & IPFS degree issuance",
    summary:
      "Replaces traditional certificate databases by issuing soul-bound ERC-721 degrees on Base Sepolia with dynamically generated client-side PDFs pinned to IPFS via Pinata.",
    category: "Full-Stack & Infrastructure",
    featured: false,
    isLive: true,
    liveUrl: "https://praman-de.vercel.app",
    liveLabel: "Live Portal",
    githubUrl: "https://github.com/Kartikvyas1604/praman",
    updatedAt: "Jul 2026",
    impactMetric: "Zero-DB Soul-Bound",
    verificationNote: "Live HTTP 200 portal + Base Sepolia smart contracts",
    stack: ["TypeScript", "Next.js", "Solidity", "Base Sepolia", "IPFS / Pinata"],
    highlights: [
      "100% on-chain state for issuer identity, degree issuance, and public revocation.",
      "In-browser PDF rendering with `@react-pdf/renderer` before pinning to IPFS.",
      "Instant cryptographic verification without central database dependencies.",
    ],
  },
  {
    id: "sweepr",
    title: "Sweepr",
    tagline: "Solana social sweepstakes platform with SIWS auth & live score feeds",
    summary:
      "End-to-end Solana dApp where groups stake SOL into an Anchor pool, receive randomized World Cup team assignments, and settle prizes automatically from live football match APIs.",
    category: "Full-Stack & Infrastructure",
    featured: false,
    isLive: true,
    liveUrl: "https://sweepr-livid.vercel.app",
    liveLabel: "Live App",
    githubUrl: "https://github.com/Kartikvyas1604/Sweepr",
    updatedAt: "Jul 2026",
    impactMetric: "Vitest + k6 Tested",
    verificationNote: "Live HTTP 200 app + Anchor 0.30 + Inngest + Redis",
    stack: ["Next.js 16", "React 19", "Anchor 0.30", "Supabase", "Upstash Redis", "Inngest"],
    highlights: [
      "Sign-In With Solana (SIWS) JWT authentication via `jose`.",
      "Event-driven Inngest cron pipelines syncing live TxLINE match results.",
      "Load-tested with k6 and unit-tested with Vitest.",
    ],
  },
  {
    id: "spectre-protocol",
    title: "Spectre Protocol",
    tagline: "Zero-knowledge copy trading with Token-2022 Confidential Transfers",
    summary:
      "Privacy-preserving asset management protocol on Solana that shields copy-trading positions and performance-fee settlements using Token-2022 Confidential Transfers.",
    category: "DeFi & Protocols",
    featured: false,
    isLive: true,
    liveUrl: "https://spectreprotocol.vercel.app",
    liveLabel: "Live App",
    githubUrl: "https://github.com/Kartikvyas1604/Spectre-Protocol",
    updatedAt: "Jan 2026",
    impactMetric: "Token-2022 ZK",
    verificationNote: "Live HTTP 200 deployment + Anchor 0.29 Solana devnet architecture",
    stack: ["Solana", "Anchor", "Token-2022", "TypeScript", "Next.js"],
    highlights: [
      "Protects institutional trade sizes and alpha from MEV front-running.",
      "Encrypted performance-fee accounting and settlement flows.",
      "Full interactive web console deployed on Vercel.",
    ],
  },
  {
    id: "trustnet",
    title: "TrustNet",
    tagline: "Enterprise privacy-preserving multi-chain payroll platform",
    summary:
      "Compliant enterprise payroll system combining zero-knowledge privacy pools, multi-chain settlement across Ethereum L2s and Sui, selective disclosure, and WebSocket monitoring.",
    category: "Full-Stack & Infrastructure",
    featured: false,
    isLive: true,
    liveUrl: "https://trustnetvpn.vercel.app",
    liveLabel: "Live Platform",
    githubUrl: "https://github.com/Kartikvyas1604/TrustNet",
    updatedAt: "Feb 2026",
    impactMetric: "ETH L2 + Sui ZK",
    verificationNote: "Live HTTP 200 enterprise platform",
    stack: ["TypeScript", "Zero-Knowledge", "Ethereum L2", "Sui", "WebSockets"],
    highlights: [
      "Selective disclosure audit trails balancing employee salary privacy with compliance.",
      "Real-time WebSocket transaction telemetry and organization controls.",
      "Multi-chain payout orchestration.",
    ],
  },
  {
    id: "patchops",
    title: "PatchOps",
    tagline: "Autonomous dependency & CVE remediation agent with sandbox proof",
    summary:
      "Scans repositories for CVEs, plans parallel remediation tasks, generates patches, proves fixes in an isolated sandbox against the real test suite, and surfaces clean merge diffs.",
    category: "AI Agents & Security",
    featured: false,
    isLive: false,
    githubUrl: "https://github.com/Kartikvyas1604/PatchOps",
    updatedAt: "Aug 2026",
    impactMetric: "Sandbox-Verified Fixes",
    verificationNote: "Monorepo with Next.js 16 console, SQLite engine & demo-repo test fixtures",
    stack: ["Next.js 16", "TypeScript", "Node.js", "SQLite", "Sandbox Runner"],
    highlights: [
      "Pipeline: TRIGGER -> SCAN -> PLAN -> FAN-OUT -> GENERATE FIX -> SANDBOX VERIFY -> MERGE.",
      "Refuses to suggest unverified patches — proves fixes against real unit/integration suites first.",
      "Ships shared UI primitives (`DiffView`, `ApproveStamp`, `StatusChip`) for human sign-off.",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    title: "Languages & Core",
    subtitle: "Typed systems across web, contracts, and agents",
    items: ["TypeScript", "JavaScript", "Rust", "Solidity", "Python", "SQL", "Kotlin"],
  },
  {
    id: "frontend",
    title: "Frontend & Motion",
    subtitle: "Interactive 3D, mobile, and responsive interfaces",
    items: ["React 19", "Next.js 16", "React Native (Expo)", "Three.js", "GSAP", "Lenis", "Anime.js", "Tailwind CSS"],
  },
  {
    id: "backend",
    title: "Backend & Data",
    subtitle: "APIs, real-time pipelines, and storage",
    items: ["Node.js", "Hono", "Express", "FastAPI", "PostgreSQL", "MongoDB", "Redis", "Supabase"],
  },
  {
    id: "ai-agents",
    title: "AI & Agent Infra",
    subtitle: "Spend guardrails, authorization, and machine payments",
    items: ["Agent Spend Policies", "x402 Payments", "Capability Isolation", "Hardware Passkey Auth", "RAG / LLM Pipelines"],
  },
  {
    id: "blockchain",
    title: "Blockchain & Security",
    subtitle: "Solana, EVM, and cryptographic custody",
    items: ["Solana (Anchor)", "EVM (Foundry)", "Uniswap v4 Hooks", "ERC-1155", "HD Wallets (BIP-32/39/44)", "TEE / MPC", "ed25519 / secp256r1"],
  },
  {
    id: "devops",
    title: "Cloud, DevOps & Testing",
    subtitle: "Automated verification on every commit",
    items: ["Docker", "Kubernetes", "GitHub Actions CI/CD", "AWS", "Vercel", "LiteSVM", "Foundry Test", "Playwright"],
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: "freelance",
    period: "Oct 2023 – Present",
    role: "Full-Stack, Blockchain & AI Developer",
    organization: "Freelance · Remote",
    location: "Vadodara, India (Global Clients)",
    type: "work",
    summary:
      "Delivered 35+ web and blockchain projects for 15+ clients from scoping through production deployment, alongside 10+ hackathon wins.",
    highlights: [
      "Engineered full-stack applications using React, Next.js, Node.js, Python, Solana (Anchor), and Docker.",
      "Built RugGuard (on-chain rug-pull risk analyzer & X bot) and OpsFlow Guardian (CI/CD + Docker/K8s health monitor).",
      "Shipped tested, security-sensitive prototypes across AI-agent wallets, escrow, and DeFi under tight hackathon deadlines.",
    ],
    tags: ["TypeScript", "Next.js", "Solana", "Solidity", "Docker", "AI Agents"],
  },
  {
    id: "ackee",
    period: "2024 · Top 13%",
    role: "School of Solana — Blockchain Security Graduate",
    organization: "Ackee Blockchain",
    location: "Season 7",
    type: "certification",
    summary:
      "Graduated in the Top 13% of Ackee Blockchain's School of Solana security engineering cohort.",
    highlights: [
      "Audited and built Solana Anchor programs focusing on PDA security, signer/account validation, and arithmetic safety.",
      "Completed practical program exploitation and defense labs using Rust and TypeScript test harnesses.",
    ],
    tags: ["Solana Security", "Anchor", "Rust", "Auditing"],
  },
  {
    id: "be-cse",
    period: "2024 – Present",
    role: "B.E. in Computer Science & Engineering",
    organization: "SVIT, Vasad",
    location: "Gujarat, India",
    type: "education",
    summary:
      "Pursuing Bachelor of Engineering in Computer Science & Engineering while shipping production software and open-source protocols.",
    highlights: [
      "Applying systems architecture, cryptography, and distributed systems coursework directly into live Web3 and AI builds.",
    ],
    tags: ["Computer Science", "Distributed Systems", "Algorithms"],
  },
  {
    id: "mkeen",
    period: "Aug 2023 – Sep 2023",
    role: "Software Engineering Intern",
    organization: "Mkeen Tech Solution",
    location: "Gujarat, India",
    type: "work",
    summary:
      "Collaborated in an engineering team to ship production MERN-stack features.",
    highlights: [
      "Implemented REST APIs, authentication flows, and client state management across core product modules.",
    ],
    tags: ["MongoDB", "Express", "React", "Node.js"],
  },
  {
    id: "diploma",
    period: "2024",
    role: "Diploma in Computer Science & Engineering",
    organization: "KPGU, Vadodara",
    location: "Gujarat, India",
    type: "education",
    summary:
      "Completed foundational engineering diploma in Computer Science & Engineering.",
    highlights: [
      "Built core foundations in programming, databases, networking, and full-stack software engineering.",
    ],
    tags: ["CS Foundations", "Databases", "Networking"],
  },
];
