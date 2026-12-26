export type ProjectCategory =
  | "AI & Security"
  | "DeFi & Protocols"
  | "Full-Stack & Mobile";

export interface PortfolioProject {
  id: string;
  title: string;
  tagline: string;
  summary: string;
  category: ProjectCategory;
  featured: boolean;
  liveUrl?: string;
  liveLabel?: string;
  githubUrl: string;
  year: string;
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
}

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

export const PROFILE = {
  name: "Kartik Vyas",
  handle: "@0xKartikvyas",
  role: "Full-Stack, Blockchain & AI Engineer",
  location: "Vadodara, India",
  availability: "Open to full-time roles & select freelance",
  email: "vkartik013@gmail.com",
  phone: "+91 70697 79720",
  github: "https://github.com/Kartikvyas1604",
  linkedin: "https://www.linkedin.com/in/kartik-vyas-7183b8238",
  x: "https://x.com/0xKartikvyas",
  resumeDownloadUrl:
    "https://drive.google.com/uc?export=download&id=1fiJEIgaxR-oRDYSiFS20vcCvkfvfQL5l",
  tldr: [
    "building web, blockchain & AI-agent infrastructure for 3+ years",
    "shipped 35+ projects across TypeScript, Rust, Solidity, React & Python",
    "won 10+ hackathons · graduated Top 13% at Ackee School of Solana",
    "focused on wallets, escrow, spend guardrails, DeFi risk & developer tooling",
  ],
  bio: "I build end to end — typed TypeScript/Node.js and Python backends, React and React Native interfaces, Solana (Anchor) and EVM (Solidity) smart contracts, and policy guardrails for autonomous AI agents.",
} as const;

export const PROJECTS: PortfolioProject[] = [
  {
    id: "aegis",
    title: "AEGIS",
    tagline: "Hardware-enclave (secp256r1) transaction firewall for Solana wallets & AI agents",
    summary:
      "Keeps funds inside an on-chain `aegis_vault` PDA with rolling hourly spend caps and CoinGecko Analyst risk attestations. Out-of-policy swaps revert on-chain and escalate to AndroidKeyStore/StrongBox biometric secp256r1 co-signing.",
    category: "AI & Security",
    featured: true,
    liveUrl: "https://aegis-proxy-production.up.railway.app/health",
    liveLabel: "API",
    githubUrl: "https://github.com/Kartikvyas1604/Aegis",
    year: "2026",
    stack: ["Rust", "Solana", "React Native", "Kotlin", "secp256r1", "Hono"],
    highlights: [
      "4-instruction atomic Flash-Guard swaps verified via the Solana `instructions` sysvar.",
      "`aegis-proxy` signs 94-byte Ed25519 CoinGecko risk attestations with a 25-second expiry.",
      "Native Android / Solana Seeker client with StrongBox P-256 biometrics, MWA, and home widget.",
    ],
  },
  {
    id: "obligor",
    title: "Obligor",
    tagline: "Confidential two-party portfolio clearing & bilateral risk netting",
    summary:
      "Computes one combined netted initial-margin figure across counterparties using capability-token session isolation, Anchor collateral escrow, pluggable TEE/MPC Rust enclaves, and x402 payment gating.",
    category: "DeFi & Protocols",
    featured: true,
    liveUrl: "https://obligors.vercel.app",
    liveLabel: "Live",
    githubUrl: "https://github.com/Kartikvyas1604/Obligor",
    year: "2026",
    stack: ["TypeScript", "Next.js", "Rust", "Anchor", "Solana", "Monad", "x402"],
    highlights: [
      "Neither counterparty nor the clearing operator sees the other desk's legs, marks, or venues.",
      "Anchor collateral-escrow program paired with pluggable TEE, MPC, and simulated Rust backends.",
      "ed25519-verified x402 payment gating with rate limiting.",
    ],
  },
  {
    id: "zero-margin",
    title: "ZeroMargin",
    tagline: "Non-custodial cross-margin engine for Uniswap v4 LPs & short hedges",
    summary:
      "Cross-margins a Uniswap v4 LP position against an offsetting short hedge on a SPAN-style 16-scenario grid, reducing locked margin by 93.22% and settling flash crashes in one atomic transaction.",
    category: "DeFi & Protocols",
    featured: true,
    liveUrl: "https://zeromargin-eg.vercel.app",
    liveLabel: "Live",
    githubUrl: "https://github.com/Kartikvyas1604/Zero-Margin",
    year: "2026",
    stack: ["TypeScript", "Next.js", "Uniswap v4", "Solidity", "Playwright"],
    highlights: [
      "Golden vector GV-01: $100K WETH/USDC LP hedged with $95K short requires $10K net margin vs $147.5K isolated.",
      "Flash-crash unwind settles in one transaction with zero liquidation penalty.",
      "Includes unit tests, golden-vector parity checks, and Playwright E2E coverage.",
    ],
  },
  {
    id: "darwin-desk",
    title: "DarwinDesk",
    tagline: "Self-funding evolutionary DeFi agent fleet on Hedera, ENSv2 & Uniswap v4",
    summary:
      "Specialist risk-intelligence agents sell telemetry over stateless HTTP 402 calls, pay their own swap gas and slippage, log traces to Hedera Consensus Service, and get pruned or mutated by net micro-USDC margin.",
    category: "AI & Security",
    featured: true,
    liveUrl: "https://darwin-desk-1.vercel.app",
    liveLabel: "Live",
    githubUrl: "https://github.com/Kartikvyas1604/Darwin-desk",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Hedera HCS", "x402", "Uniswap v4", "ENSv2"],
    highlights: [
      "Every revenue line, cost, and decision trace lands on Hedera Consensus Service.",
      "Epoch controller replays the ledger in integer micro-USDC to prune unprofitable agents.",
      "Automated CI and live `/api/selftest` health diagnostics.",
    ],
  },
  {
    id: "cadence",
    title: "Cadence",
    tagline: "Uniswap v4 hook selling per-epoch execution capacity as ERC-1155 slots",
    summary:
      "Partitions Uniswap v4 reserves into active and passive liquidity and gates swaps inside `beforeSwap` using ERC-1155 cadence slots to mitigate LVR, paired with a The Graph subgraph and Hedera x402 endpoint.",
    category: "DeFi & Protocols",
    featured: true,
    liveUrl: "https://cadence-eg.vercel.app",
    liveLabel: "Live",
    githubUrl: "https://github.com/Kartikvyas1604/Cadence",
    year: "2026",
    stack: ["Solidity", "Foundry", "Uniswap v4", "ERC-1155", "The Graph", "Next.js"],
    highlights: [
      "Active/passive split inside `beforeSwap` prevents multi-block passive depth drain.",
      "Foundry-tested and deployed on Sepolia and Base Sepolia.",
      "Includes a custom The Graph subgraph and Hedera x402 intelligence endpoint.",
    ],
  },
  {
    id: "accord",
    title: "Accord",
    tagline: "Confidential multi-agent coordination on MagicBlock Ephemeral Rollups",
    summary:
      "Agents register on-chain, commit encrypted intents with sub-second latency inside MagicBlock TEE-attested rooms, and settle final outcomes back to Solana L1.",
    category: "AI & Security",
    featured: true,
    liveUrl: "https://accord-magicblock.vercel.app",
    liveLabel: "Live",
    githubUrl: "https://github.com/Kartikvyas1604/Accord",
    year: "2026",
    stack: ["TypeScript", "Solana", "MagicBlock ER", "TEE", "Next.js"],
    highlights: [
      "On-chain room registration with Ephemeral Rollup delegation for real-time coordination.",
      "Coordinator TEE attestation before L1 settlement.",
      "Typed TypeScript SDK and REST endpoints for agent integration.",
    ],
  },
  {
    id: "kalibr",
    title: "Kalibr",
    tagline: "Passkey-co-signed AI trading terminal with Flash-Guard Smart Vaults",
    summary:
      "Non-custodial AI trading terminal where capital stays inside a Smart Vault PDA with zero admin withdrawal authority, governed by `KALIBR-1` fixed-point BigInt risk math and WebAuthn P-256 hardware co-signing.",
    category: "AI & Security",
    featured: false,
    githubUrl: "https://github.com/Kartikvyas1604/Kalibr",
    year: "2026",
    stack: ["Next.js", "React", "TypeScript", "WebAuthn P-256", "Solana"],
    highlights: [
      "Bots only construct atomic swaps settling into the vault's destination token account.",
      "Continuous `KALIBR-1` BigInt risk engine bounds exposure during volatility spikes.",
      "Hardware FaceID / TouchID (`secp256r1`) escalation for high-risk actions.",
    ],
  },
  {
    id: "floorline",
    title: "Floorline",
    tagline: "Self-managing NEAR tokenized vault with pre-committed loss floor",
    summary:
      "Deposit USDC from 30+ chains via NEAR Intents 1Click API, split into an escrowed reserve and risk budget with an automated on-chain de-risk rule and NEAR NFT position receipts.",
    category: "DeFi & Protocols",
    featured: false,
    githubUrl: "https://github.com/Kartikvyas1604/Floorline",
    year: "2026",
    stack: ["Rust", "NEAR", "NEAR Intents", "Next.js", "TypeScript"],
    highlights: [
      "Rust vault and escrow contracts exercised on NEAR testnet.",
      "Live quotes and cross-chain deposit routes via NEAR Intents 1Click API.",
      "Contract invariant tests covering reserve isolation.",
    ],
  },
  {
    id: "covenant-guard",
    title: "CovenantGuard",
    tagline: "On-chain policy layer for AI-agent wallets on Solana",
    summary:
      "Anchor vault enforcing daily spend caps, destination and SPL mint whitelists, revocable session keys, and an emergency pause. Agents only propose transactions; the program approves or reverts them.",
    category: "AI & Security",
    featured: false,
    githubUrl: "https://github.com/Kartikvyas1604/CovenantGuard",
    year: "2026",
    stack: ["Rust", "Anchor", "Solana", "Next.js", "GitHub Actions"],
    highlights: [
      "Rolling 24h spend caps and destination/mint allowlists enforced on-chain.",
      "Instant principal revocation for session keys and global emergency pause.",
      "Next.js dashboard to draft, seal, and monitor policies.",
    ],
  },
  {
    id: "escapement",
    title: "Escapement",
    tagline: "On-chain market for scheduled MagicBlock execution slots",
    summary:
      "8-instruction Anchor program with PDA-escrowed lease fees, iteration caps, and expiry settlement on Solana devnet, backed by 29 LiteSVM tests and CI.",
    category: "DeFi & Protocols",
    featured: false,
    githubUrl: "https://github.com/Kartikvyas1604/Escapement",
    year: "2026",
    stack: ["Rust", "Anchor", "LiteSVM", "MagicBlock", "Next.js"],
    highlights: [
      "Full mint, tick, and settle lifecycle exercised on Solana devnet.",
      "29 LiteSVM tests covering lease escrow, iteration caps, and fee settlement.",
      "CI pipeline covering lint, types, tests, build, and Anchor.",
    ],
  },
  {
    id: "domicile",
    title: "Domicile",
    tagline: "Local-first spend-policy gate for AI agents on Cashu ecash",
    summary:
      "Blocks agent spend against untrusted mints, auto-evacuates funds via Lightning melt or rebalance, and ships a CLI with a stable exit-code contract plus a rate-limited, timing-safe bearer-auth REST API.",
    category: "AI & Security",
    featured: false,
    githubUrl: "https://github.com/Kartikvyas1604/domicile",
    year: "2026",
    stack: ["TypeScript", "Node.js", "Cashu Ecash", "CLI", "REST API"],
    highlights: [
      "Deterministic CLI exit-code contract for agent runtimes.",
      "REST API with input validation, rate limiting, and timing-safe bearer auth.",
      "DENY -> evacuate -> ALLOW trust-floor enforcement.",
    ],
  },
  {
    id: "safemask",
    title: "SafeMask",
    tagline: "Non-custodial 12-chain mobile wallet with Zcash Sapling privacy",
    summary:
      "React Native (Expo) wallet supporting 12 blockchain networks from a single BIP-39 phrase via BIP-32/44 HD derivation, AES-256 encrypted storage, biometric auto-lock, NFC payments, and Zcash Sapling shielded transactions.",
    category: "Full-Stack & Mobile",
    featured: false,
    githubUrl: "https://github.com/Kartikvyas1604/SafeMask",
    year: "2026",
    stack: ["React Native", "Expo", "TypeScript", "AES-256", "Zcash Sapling"],
    highlights: [
      "Single mnemonic HD derivation across 12 networks.",
      "Shielded Zcash Sapling transactions and NFC / mesh payment flows.",
      "Biometric authentication and auto-lock keystore protection.",
    ],
  },
  {
    id: "shieldvault",
    title: "ShieldVault",
    tagline: "ZK-proof-secured delta-neutral yield vault monorepo on Solana",
    summary:
      "Turborepo monorepo for privacy-preserving delta-neutral yield strategies, zero-knowledge proof verification views, position analytics, and a versioned REST API.",
    category: "DeFi & Protocols",
    featured: false,
    liveUrl: "https://cipher-yield.vercel.app",
    liveLabel: "Live",
    githubUrl: "https://github.com/Kartikvyas1604/ShieldVault",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Solana", "ZK Proofs", "Turborepo"],
    highlights: [
      "Dedicated views for vault positions, proofs, execution telemetry, and strategy risk.",
      "Cleanly versioned `/api/v1` backend boundary.",
    ],
  },
  {
    id: "opsflow-guardian",
    title: "OpsFlow Guardian",
    tagline: "CI/CD, Docker/Kubernetes health monitor & multi-agent automation",
    summary:
      "Enterprise workflow automation and infrastructure monitor featuring planning, execution, and auditing agents with human approval gates, RBAC, and audit trails.",
    category: "Full-Stack & Mobile",
    featured: false,
    liveUrl: "https://opsflow-guardian.vercel.app",
    liveLabel: "Live",
    githubUrl: "https://github.com/Kartikvyas1604/opsflow-guardian",
    year: "2025",
    stack: ["React", "TypeScript", "Python", "Supabase", "Docker", "Kubernetes"],
    highlights: [
      "Multi-tenant RBAC with explicit human-in-the-loop approval workflows.",
      "Timestamped audit trails for compliance and incident tracking.",
    ],
  },
  {
    id: "praman",
    title: "Praman",
    tagline: "On-chain university credentialing with soul-bound NFTs & IPFS",
    summary:
      "Zero-database credentialing platform issuing soul-bound ERC-721 degrees on Base Sepolia with client-side generated PDFs pinned to IPFS via Pinata and on-chain revocation.",
    category: "Full-Stack & Mobile",
    featured: false,
    liveUrl: "https://praman-de.vercel.app",
    liveLabel: "Live",
    githubUrl: "https://github.com/Kartikvyas1604/praman",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Solidity", "Base Sepolia", "IPFS"],
    highlights: [
      "All issuer identity, certificate, and revocation state lives on-chain.",
      "In-browser PDF rendering before pinning to IPFS.",
    ],
  },
  {
    id: "sweepr",
    title: "Sweepr",
    tagline: "Solana sweepstakes platform with SIWS auth & live score sync",
    summary:
      "Groups stake SOL into an Anchor pool, receive randomized World Cup team assignments, and settle prizes automatically from live football score feeds.",
    category: "Full-Stack & Mobile",
    featured: false,
    liveUrl: "https://sweepr-livid.vercel.app",
    liveLabel: "Live",
    githubUrl: "https://github.com/Kartikvyas1604/Sweepr",
    year: "2026",
    stack: ["Next.js", "Anchor", "Supabase", "Redis", "Inngest", "Vitest"],
    highlights: [
      "Sign-In With Solana (SIWS) JWT authentication and Inngest background sync.",
      "Tested with Vitest and k6 load suites.",
    ],
  },
  {
    id: "spectre-protocol",
    title: "Spectre Protocol",
    tagline: "Zero-knowledge copy trading with Token-2022 Confidential Transfers",
    summary:
      "Privacy-preserving asset management on Solana shielding copy-trading positions and performance-fee settlements via Token-2022 Confidential Transfers.",
    category: "DeFi & Protocols",
    featured: false,
    liveUrl: "https://spectreprotocol.vercel.app",
    liveLabel: "Live",
    githubUrl: "https://github.com/Kartikvyas1604/Spectre-Protocol",
    year: "2026",
    stack: ["Solana", "Anchor", "Token-2022", "TypeScript", "Next.js"],
    highlights: [
      "Protects institutional position sizes from MEV front-running.",
      "Encrypted performance-fee accounting and settlement flows.",
    ],
  },
  {
    id: "trustnet",
    title: "TrustNet",
    tagline: "Privacy-preserving multi-chain enterprise payroll platform",
    summary:
      "Combines zero-knowledge privacy pools, multi-chain settlement across Ethereum L2s and Sui, selective disclosure, and real-time WebSocket monitoring.",
    category: "Full-Stack & Mobile",
    featured: false,
    liveUrl: "https://trustnetvpn.vercel.app",
    liveLabel: "Live",
    githubUrl: "https://github.com/Kartikvyas1604/TrustNet",
    year: "2026",
    stack: ["TypeScript", "ZK Proofs", "Ethereum L2", "Sui", "WebSockets"],
    highlights: [
      "Selective disclosure audit trails balancing payroll privacy with compliance.",
      "Real-time WebSocket transaction telemetry.",
    ],
  },
  {
    id: "patchops",
    title: "PatchOps",
    tagline: "Autonomous dependency & CVE remediation agent with sandbox proof",
    summary:
      "Scans repositories for CVEs, generates dependency patches, proves fixes inside an isolated sandbox against the project's real test suite, and surfaces clean merge diffs.",
    category: "AI & Security",
    featured: false,
    githubUrl: "https://github.com/Kartikvyas1604/PatchOps",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Node.js", "SQLite", "Sandbox"],
    highlights: [
      "Only surfaces merge approvals after passing the real test suite in sandbox.",
      "Includes diff viewer, confidence scoring, and audit logs.",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    label: "languages",
    items: ["TypeScript", "JavaScript", "Rust", "Solidity", "Python", "SQL", "Kotlin"],
  },
  {
    id: "frontend",
    label: "frontend & motion",
    items: ["React", "Next.js", "React Native (Expo)", "Tailwind CSS", "Three.js", "GSAP", "Lenis", "Anime.js"],
  },
  {
    id: "backend",
    label: "backend & data",
    items: ["Node.js", "Express", "Hono", "FastAPI", "PostgreSQL", "MongoDB", "Redis", "Supabase"],
  },
  {
    id: "ai-agents",
    label: "ai & agents",
    items: ["Agent wallet policies", "Spend guardrails", "x402 agent payments", "Hardware passkey co-signing", "FastAPI"],
  },
  {
    id: "blockchain",
    label: "blockchain & security",
    items: ["Solana (Anchor)", "EVM (Foundry)", "Uniswap v4 hooks", "ERC-1155", "HD wallets (BIP-32/39/44)", "TEE / MPC", "ed25519 / secp256r1"],
  },
  {
    id: "devops",
    label: "cloud & testing",
    items: ["Docker", "Kubernetes", "GitHub Actions CI/CD", "AWS", "Vercel", "LiteSVM", "Foundry", "Playwright"],
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: "freelance",
    period: "Oct 2023 – Present",
    role: "Full-Stack, Blockchain & AI Developer",
    organization: "Freelance",
    location: "Remote",
    type: "work",
    summary:
      "Delivered 35+ web and blockchain projects for 15+ clients using React, Next.js, Node.js, Solana, and Docker, from scoping through deployment.",
    highlights: [
      "Built RugGuard (smart-contract and on-chain rug-pull risk analyzer) and OpsFlow Guardian (CI/CD and Docker/Kubernetes health monitor).",
      "Won 10+ hackathons by shipping working, tested prototypes under tight deadlines.",
    ],
  },
  {
    id: "mkeen",
    period: "Aug 2023 – Sep 2023",
    role: "Software Engineering Intern",
    organization: "Mkeen Tech Solution",
    location: "Vadodara",
    type: "work",
    summary:
      "Built MERN-stack features in an engineering team: REST APIs, authentication, and state management.",
    highlights: [],
  },
  {
    id: "ackee",
    period: "2024",
    role: "School of Solana — Blockchain Security (Top 13%)",
    organization: "Ackee Blockchain",
    location: "Season 7",
    type: "certification",
    summary:
      "Graduated in the top 13% of Ackee Blockchain's Solana security engineering cohort.",
    highlights: [],
  },
  {
    id: "be-cse",
    period: "2024 – Present",
    role: "B.E. Computer Science & Engineering",
    organization: "SVIT, Vasad",
    location: "Gujarat, India",
    type: "education",
    summary: "",
    highlights: [],
  },
  {
    id: "diploma",
    period: "2024",
    role: "Diploma, Computer Science & Engineering",
    organization: "KPGU, Vadodara",
    location: "Gujarat, India",
    type: "education",
    summary: "",
    highlights: [],
  },
];
