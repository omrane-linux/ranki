export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Platform", href: "#services" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Pricing", href: "#pricing" },
];

export const AI_ENGINES = [
  { name: "Perplexity", short: "Perplexity", score: 74, avgRank: "#1.6", icon: "/images/marks/perplexity.png", delta: "+16%" },
  { name: "ChatGPT", short: "ChatGPT", score: 68, avgRank: "#1.9", icon: "/images/marks/openai.png", delta: "+13%" },
  { name: "Gemini", short: "Gemini", score: 61, avgRank: "#2.3", icon: "/images/marks/gemini.png", delta: "+10%" },
  { name: "Claude", short: "Claude", score: 56, avgRank: "#2.5", icon: "/images/marks/claude.png", delta: "+8%" },
  { name: "Google AI Mode", short: "Google AI", score: 51, avgRank: "#2.8", icon: "/images/marks/google.png", delta: "+7%" },
];

export const TICKER_ITEMS = [
  "5 Core AI Engines",
  "Weekly Prompt Tracking",
  "Citation Source Graph",
  "Website Autopilot",
  "White-Label Portals",
  "Early Access Waitlist",
];

export const LAUNCH_CAPABILITIES = [
  {
    id: "prompts",
    module: "Module 01 · Tracking Engine",
    title: "Weekly Prompt Engine",
    subtitle: "5 AI Engines · Scheduled Runs",
    metricLabel: "Sample Benchmark Score",
    number: "62.0",
    suffix: "%",
    summary: "Simulate real buyer prompts across 5 AI engines every week to see where your brand appears.",
    subStats: [
      { label: "Engines tracked", value: "5 core" },
      { label: "Run cadence", value: "Weekly" },
    ],
    highlights: ["Prompt library setup", "Competitor share of voice", "Engine-by-engine delta"],
  },
  {
    id: "citations",
    module: "Module 02 · Source Attribution",
    title: "Citation Source Graph",
    subtitle: "Domain & URL Breakdown",
    metricLabel: "Top Source Share",
    number: "21.6",
    suffix: "%",
    summary: "Inspect every cited URL grouped by root domain so you know which reviews and threads shape AI answers.",
    subStats: [
      { label: "Primary domains", value: "Reviews + Forums" },
      { label: "Gap detection", value: "Automated" },
    ],
    highlights: ["Reddit & G2 mapping", "Missing domain alerts", "Outreach target list"],
  },
  {
    id: "autopilot",
    module: "Module 03 · Site Optimization",
    title: "Autopilot Audit Loop",
    subtitle: "Schema · Structure · Content",
    metricLabel: "Automated Site Checks",
    number: "48",
    suffix: "",
    summary: "Automated weekly crawls check robots rules, schema markup, and answer clarity before drafting clean fixes.",
    subStats: [
      { label: "Control target", value: "+14 pts" },
      { label: "CMS targets", value: "6 platforms" },
    ],
    highlights: ["llms.txt & bot checks", "Brand-fact drafts", "Held-back control group"],
  },
  {
    id: "developer",
    module: "Module 04 · Agency & API",
    title: "MCP Server & Client Portals",
    subtitle: "OpenAPI 3.1 · Custom Domain",
    metricLabel: "Native MCP Tools at Launch",
    number: "14",
    suffix: "",
    summary: "Query visibility data inside Claude Code or Cursor and share white-label portals without client logins.",
    subStats: [
      { label: "Auth mode", value: "Token / SSO" },
      { label: "Client logins", value: "Optional" },
    ],
    highlights: ["One-line MCP setup", "White-label reporting", "Webhook alerts"],
  },
];

export const SERVICE_CARDS = [
  {
    step: "01",
    category: "Track",
    title: "AI Rank & Mention Tracker",
    tagline: "Measure. Score",
    description:
      "Ask Perplexity, ChatGPT, Gemini, Claude, and Google AI Mode your buyers' real questions every week to measure brand visibility.",
    badges: [
      { label: "Perplexity", icon: "/images/marks/perplexity.png" },
      { label: "ChatGPT", icon: "/images/marks/openai.png" },
      { label: "Gemini", icon: "/images/marks/gemini.png" },
      { label: "Claude", icon: "/images/marks/claude.png" },
    ],
  },
  {
    step: "02",
    category: "Track",
    title: "Citations & GEO Audits",
    tagline: "Inspect. Understand",
    description:
      "Open cited URLs grouped by domain (Reddit, G2, Trustpilot, Capterra) alongside 48 automated crawler, schema, and readiness checks.",
    badges: [
      { label: "Reddit", icon: "/images/marks/reddit.png" },
      { label: "G2", icon: "/images/marks/g2.png" },
      { label: "Trustpilot", icon: "/images/marks/trustpilot.png" },
      { label: "Capterra", icon: "/images/marks/capterra.png" },
    ],
  },
  {
    step: "03",
    category: "Optimize",
    title: "Autopilot & Content Studio",
    tagline: "Draft. Publish",
    description:
      "Draft content grounded in verified brand facts and publish approved diffs directly to WordPress, Shopify, Webflow, Wix, Ghost, or GitHub.",
    badges: [
      { label: "WordPress", icon: "/images/marks/wordpress.png" },
      { label: "Shopify", icon: "/images/logos/shopify.svg" },
      { label: "Webflow", icon: "/images/marks/webflow.png" },
      { label: "Ghost", icon: "/images/logos/ghost.svg" },
    ],
  },
  {
    step: "04",
    category: "Automate",
    title: "Agency Suite & MCP Server",
    tagline: "Scale. Report",
    description:
      "Prepare white-label monthly reports, custom-domain client portals, GA4 AI traffic insights, and MCP access for Claude Code and Cursor.",
    badges: [
      { label: "Claude", icon: "/images/marks/claude.png" },
      { label: "Cursor", icon: "/images/marks/cursor.png" },
      { label: "GA4", icon: "/images/marks/google-analytics.png" },
      { label: "GSC", icon: "/images/marks/search-console.png" },
    ],
  },
];

export const INDUSTRIES = [
  {
    name: "Agencies",
    headline: "White-label AI visibility priced per agency, not per client.",
    description: "Designed for client portals on your own domain, automated PDF reporting, approval links, and prospecting workflows.",
    stat: "Up to 250 brands",
    statSub: "on Agency Plus tier",
  },
  {
    name: "E-commerce",
    headline: "Show up inside product comparisons and buyer guides.",
    description: "Monitor how AI assistants rank your SKUs against category marketplaces and review roundups.",
    stat: "SKU tracking",
    statSub: "comparison & roundup prompts",
  },
  {
    name: "SaaS",
    headline: "Own category queries, alternatives, and review citations.",
    description: "Track brand mentions alongside G2, Capterra, and Reddit threads where software buyers research tools.",
    stat: "Review + Reddit",
    statSub: "citation attribution",
  },
  {
    name: "Enterprise",
    headline: "Multi-brand tracking with API-first governance and MCP.",
    description: "Monitor regional product lines simultaneously and feed structured citation events directly into your internal stack.",
    stat: "5 engines",
    statSub: "OpenAPI 3.1 + MCP",
  },
  {
    name: "Healthcare",
    headline: "Monitor trust signals, entity accuracy, and local clinics.",
    description: "Verify that AI assistants cite accurate practitioner credentials, locations, and published clinical pages.",
    stat: "48 checks",
    statSub: "weekly site audit",
  },
  {
    name: "Finance",
    headline: "Compliance-safe visibility on high-intent advisory prompts.",
    description: "Audit what assistants quote about your rates, offerings, and documentation before prospects visit your site.",
    stat: "URL-level",
    statSub: "source verification",
  },
  {
    name: "Real Estate",
    headline: "Target city-level queries and neighborhood searches.",
    description: "Track local visibility alongside neighborhood guides and directory citations across major AI assistants.",
    stat: "City prompts",
    statSub: "regional tracking",
  },
  {
    name: "Marketing",
    headline: "Connect AI visibility to GA4 referral traffic and conversions.",
    description: "Pair weekly prompt scores with Google Analytics 4 and Search Console data to evaluate content lift.",
    stat: "GA4 + GSC",
    statSub: "built-in attribution",
  },
];

export const PROCESS_STEPS = [
  {
    step: "Step 01",
    title: "See where you are missing across 5 AI engines",
    description:
      "Add your domain once. RankLoop runs your buyers' real questions across Perplexity, ChatGPT, Gemini, Claude, and Google AI Mode every week, replacing manual copy-paste checks.",
    withoutLabel: "Manual workflow",
    withoutText: "Asking ChatGPT one prompt at a time and pasting screenshots into a spreadsheet that goes stale within a week.",
    withLabel: "With RankLoop",
    withText: "One normalized score per engine from real answers, highlighting missed prompts and the brands cited instead.",
    badge: "5 engines",
    kind: "missing" as const,
  },
  {
    step: "Step 02",
    title: "Let Autopilot draft prioritized fixes",
    description:
      "Weekly crawls run 48 technical, schema, and AI-readiness checks to spot missing citations and prepare structured drafts grounded in your brand facts.",
    withoutLabel: "Manual workflow",
    withoutText: "Ideas pile up in scattered docs with no citation context, no priority order, and weeks of copy edits.",
    withLabel: "With RankLoop",
    withText: "Prioritized task queues ranked by opportunity, plus Content Studio drafts backed by verified brand facts.",
    badge: "48 checks/wk",
    kind: "plan" as const,
  },
  {
    step: "Step 03",
    title: "Publish directly & track controlled lift",
    description:
      "Ship approved updates to WordPress, Shopify, Webflow, Wix, Ghost, or GitHub while holding back untouched control pages to measure real visibility changes.",
    withoutLabel: "Manual workflow",
    withoutText: "Drafts sit unpublished in a CMS with no way to prove which edits improved AI recommendations.",
    withLabel: "With RankLoop",
    withText: "One-click CMS publishing paired with control-group comparison across your weekly visibility reports.",
    badge: "Control tested",
    kind: "publish" as const,
  },
];

export const PRICING_PLANS = [
  {
    id: "starter",
    name: "Starter",
    monthly: 39,
    yearly: 29,
    yearlyTotal: 348,
    save: 120,
    description: "Planned for a single brand getting into AI answers.",
    allowance: "100 prompt runs/mo",
    meta: "1 brand · Owner seat",
    features: [
      "All 5 core AI engines included",
      "Weekly Autopilot check (48 checks)",
      "Content Studio & brand facts",
      "WordPress, Shopify & Webflow sync",
    ],
    featured: false,
    dark: false,
  },
  {
    id: "pro",
    name: "Pro",
    monthly: 69,
    yearly: 55,
    yearlyTotal: 660,
    save: 168,
    description: "Built for growth teams scaling content and outreach.",
    allowance: "350 prompt runs/mo",
    meta: "5 brands · 3 team seats",
    features: [
      "Weekly tracking across 5 engines",
      "Citation outreach workflows",
      "Held-back control measurement",
      "GA4 & Search Console attribution",
    ],
    featured: false,
    dark: false,
  },
  {
    id: "agency",
    name: "Agency",
    monthly: 119,
    yearly: 95,
    yearlyTotal: 1140,
    save: 288,
    description: "White-label reporting & portals for client retainers.",
    allowance: "750 prompt runs/mo",
    meta: "30 brands · 10 team seats",
    features: [
      "White-label PDF & email reports",
      "Shareable client portals (no logins)",
      "One-click content approval links",
      "Agency prospecting workflows",
    ],
    featured: false,
    dark: false,
  },
  {
    id: "agency-plus",
    name: "Agency Plus",
    monthly: 229,
    yearly: 179,
    yearlyTotal: 2148,
    save: 600,
    description: "The complete workspace on your custom domain.",
    allowance: "1,500 prompt runs/mo",
    meta: "250 brands · 25 team seats",
    features: [
      "Full RankLoop app on custom domain",
      "Client logins & workspace roles",
      "Custom branded sender emails",
      "API, MCP Server & priority onboarding",
    ],
    featured: false,
    dark: true,
  },
];

export const EARLY_ACCESS_PERKS = [
  {
    num: "01",
    badge: "Founding Cohort",
    headline: "First in line for Q1 closed beta access.",
    description:
      "RankLoop is currently in active development. Pre-registering reserves your spot in our initial onboarding waves so you can connect your brand and run your first 5-engine audit before public launch.",
    perkLabel: "Wave priority",
    perkValue: "Email invite · No card",
  },
  {
    num: "02",
    badge: "Rate Lock",
    headline: "Lock founding launch pricing for your workspace.",
    description:
      "Waitlist members receive a permanent founding discount on Starter, Pro, Agency, or Agency Plus tiers when billing opens, plus starter runs to benchmark your current AI visibility.",
    perkLabel: "Early-bird perk",
    perkValue: "Founding rate lock",
  },
  {
    num: "03",
    badge: "Co-Design",
    headline: "Shape the CMS integrations and MCP tools we ship next.",
    description:
      "Early adopters get direct access to our product team to request custom prompt templates, CMS connectors, and MCP tool endpoints tailored to your workflow.",
    perkLabel: "Direct channel",
    perkValue: "Roadmap voting",
  },
];

export const FAQS = [
  {
    q: "What happens after I pre-register with my email?",
    a: "Your email reserves a spot on the RankLoop early-access waitlist. As each beta wave opens, we will send your private invite link so you can add your website and run your first 5-engine visibility audit.",
  },
  {
    q: "When is RankLoop launching?",
    a: "RankLoop is currently in active development and internal testing. Closed beta invites roll out in waves ahead of public launch, prioritized in the order teams pre-registered.",
  },
  {
    q: "Do I need a credit card to pre-register?",
    a: "No. Pre-registration only asks for your email address. There is no credit card, billing info, or commitment required.",
  },
  {
    q: "Which AI platforms will RankLoop track at launch?",
    a: "At v1 launch, RankLoop focuses on the 5 core AI answer engines buyers rely on most: Perplexity, ChatGPT, Gemini, Claude, and Google AI Mode.",
  },
  {
    q: "Does RankLoop only track, or also help ship fixes?",
    a: "Alongside weekly tracking, Autopilot will run 48 technical, schema, and AI-readiness checks and generate brand-grounded page drafts ready for WordPress, Shopify, Webflow, Wix, Ghost, or GitHub.",
  },
  {
    q: "Will agencies be able to white-label RankLoop?",
    a: "Yes. Agency tiers are planned with shareable no-login client portals, automated white-label reports, and custom-domain workspaces priced per agency rather than per client.",
  },
  {
    q: "Is an MCP Server included at launch?",
    a: "Yes. We are building a native HTTP MCP Server and OpenAPI 3.1 REST API so teams can inspect scores, citations, and Autopilot tasks directly inside Claude Code or Cursor.",
  },
  {
    q: "Are the dashboard numbers shown on this page live customer data?",
    a: "No. Because RankLoop is still in development, all dashboard metrics and charts shown on this pre-launch page are sample product previews.",
  },
];
