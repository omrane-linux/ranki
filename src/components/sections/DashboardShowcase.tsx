"use client";

import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Bell,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  FileCode2,
  Globe,
  HelpCircle,
  LayoutGrid,
  LineChart,
  Plus,
  RefreshCw,
  Search,
  Terminal,
  TrendingUp,
} from "lucide-react";
import { AI_ENGINES } from "@/data/rankloop";

const MCP_CMD = "claude mcp add --transport http --scope user rankloop https://mcp.rankloop.com/mcp";

type WorkspaceView = "overview" | "prompts" | "citations" | "autopilot" | "mcp";

const INITIAL_PROMPTS = [
  {
    prompt: "best automated QA tools for fast-growing SaaS teams",
    rank: "#1",
    score: "80%",
    status: "Cited",
    engines: ["/images/marks/perplexity.png", "/images/marks/openai.png", "/images/marks/gemini.png", "/images/marks/claude.png"],
  },
  {
    prompt: "enterprise API regression testing platform comparison",
    rank: "#2",
    score: "64%",
    status: "Cited",
    engines: ["/images/marks/perplexity.png", "/images/marks/openai.png", "/images/marks/google.png"],
  },
  {
    prompt: "how to automate release QA in GitHub pull requests",
    rank: "Gap",
    score: "20%",
    status: "Gap found",
    engines: ["/images/marks/claude.png"],
  },
  {
    prompt: "alternatives to manual browser QA checklists",
    rank: "#2",
    score: "68%",
    status: "Cited",
    engines: ["/images/marks/openai.png", "/images/marks/gemini.png", "/images/marks/perplexity.png"],
  },
];

const INITIAL_TASKS = [
  {
    id: "faq-schema",
    title: "Add FAQPage JSON-LD & direct answer block to /pricing",
    category: "Schema · 4 checks",
    impact: "+6.4 pts est.",
    approved: true,
  },
  {
    id: "comparison-page",
    title: "Draft comparison page: Automated QA vs manual checklists",
    category: "Content Studio · Prompt gap",
    impact: "+4.8 pts est.",
    approved: false,
  },
  {
    id: "llms-txt",
    title: "Allow AI crawlers & publish structured /llms.txt index",
    category: "Crawling · Robots rule",
    impact: "+3.2 pts est.",
    approved: false,
  },
];

const MCP_TOOLS = [
  {
    name: "get_visibility",
    latency: "48ms",
    sample: `{
  "domain": "acme-cloud.io",
  "overall_visibility": 62.0,
  "engines": { "perplexity": 74, "chatgpt": 68, "gemini": 61 }
}`,
  },
  {
    name: "list_citations",
    latency: "62ms",
    sample: `{
  "top_domains": [
    { "domain": "reddit.com", "share_pct": 21.6, "urls": 36 },
    { "domain": "g2.com", "share_pct": 15.4, "urls": 24 }
  ]
}`,
  },
  {
    name: "get_autopilot_tasks",
    latency: "54ms",
    sample: `{
  "pending": 3,
  "top_fix": "Add FAQPage JSON-LD to /pricing",
  "estimated_lift_pts": 6.4
}`,
  },
];

export function DashboardShowcase() {
  const [view, setView] = useState<WorkspaceView>("overview");
  const [cadence, setCadence] = useState<"Weekly" | "Monthly">("Weekly");
  const [selectedEngineIdx, setSelectedEngineIdx] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [prompts, setPrompts] = useState(INITIAL_PROMPTS);
  const [addingPrompt, setAddingPrompt] = useState(false);
  const [newPromptText, setNewPromptText] = useState("");
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [activeTool, setActiveTool] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onViewChange = (e: Event) => {
      const next = (e as CustomEvent<WorkspaceView>).detail;
      if (next) setView(next);
    };
    window.addEventListener("rankloop:workspace-view", onViewChange);
    return () => window.removeEventListener("rankloop:workspace-view", onViewChange);
  }, []);

  const selectedEngine = selectedEngineIdx !== null ? AI_ENGINES[selectedEngineIdx] : null;
  const ringPercent = selectedEngine ? selectedEngine.score : 62;
  const ringCircumference = 2 * Math.PI * 44;
  const ringOffset = ringCircumference - (ringPercent / 100) * ringCircumference;

  const filteredPrompts = prompts.filter((p) =>
    p.prompt.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  const handleAddPrompt = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newPromptText.trim();
    if (!cleaned) return;
    setPrompts((prev) => [
      {
        prompt: cleaned,
        rank: "#3",
        score: "48%",
        status: "Queued",
        engines: ["/images/marks/perplexity.png", "/images/marks/openai.png"],
      },
      ...prev,
    ]);
    setNewPromptText("");
    setAddingPrompt(false);
    setView("prompts");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(MCP_CMD);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, approved: !t.approved } : t))
    );
  };

  const menuItems: { key: WorkspaceView; label: string; icon: typeof LayoutGrid; badge?: string }[] = [
    { key: "overview", label: "Dashboard", icon: LayoutGrid },
    { key: "prompts", label: "Prompt Monitor", icon: Search, badge: String(prompts.length) },
    { key: "citations", label: "Cited Sources", icon: Globe },
    { key: "autopilot", label: "Autopilot Queue", icon: FileCode2, badge: String(tasks.filter((t) => !t.approved).length) },
    { key: "mcp", label: "MCP & API", icon: Terminal },
  ];

  // Smooth curved spline matching Lighter's Real Time Impressions chart
  const curvePath =
    cadence === "Weekly"
      ? "M 20 128 C 58 104, 82 54, 118 76 C 154 98, 178 134, 214 134 C 250 134, 276 74, 314 66 C 350 58, 374 62, 412 30"
      : "M 20 136 C 64 122, 92 98, 128 84 C 164 70, 196 106, 232 96 C 268 86, 304 52, 340 44 C 374 36, 392 28, 412 22";

  const curveArea = `${curvePath} L 412 152 L 20 152 Z`;

  return (
    <section id="dashboard" aria-labelledby="dashboard-heading" className="rl-shell">
      <h2 id="dashboard-heading" className="sr-only">
        RankLoop Interactive Workspace Preview
      </h2>
      <div className="rl-mesh-showcase relative overflow-hidden rounded-[28px] border border-white/25 px-3.5 pt-8 pb-6 shadow-[0_24px_64px_rgba(7,13,62,0.18)] sm:px-9 sm:pt-12 sm:pb-10 lg:px-14">
        <div className="rl-dot-grid-light pointer-events-none absolute inset-0 opacity-35" />

        <div data-showcase-rise className="relative z-10 mx-auto max-w-[1200px]">
          {/* Signature Lighter Stacked Glass Back-Layers */}
          <div className="mx-auto hidden w-[82%] rounded-t-[20px] border border-b-0 border-white/40 bg-white/30 pt-3 backdrop-blur-md sm:block" />
          <div className="mx-auto hidden w-[91%] rounded-t-[22px] border border-b-0 border-white/55 bg-white/48 pt-3.5 backdrop-blur-md sm:block" />

          {/* Main Dashboard Window Shell */}
          <div className="overflow-hidden rounded-[24px] border border-white/80 bg-[#fafafa] p-2.5 shadow-[0_32px_85px_rgba(4,7,35,0.34)] sm:p-3.5">
            <div className="grid gap-3.5 lg:grid-cols-12">
              {/* Inset Jet-Black Glossy Sidebar (Lighter signature!) */}
              <aside className="flex flex-col justify-between rounded-[18px] bg-gradient-to-b from-[#1a1a1f] via-[#0c0c10] to-[#050507] p-5 text-white shadow-lg lg:col-span-3">
                <div>
                  {/* Brand Mark Inside Sidebar */}
                  <div className="flex items-center gap-2.5 px-1">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#3b82f6] to-[#1e3a8a] ring-1 ring-white/20">
                      <svg viewBox="0 0 28 28" fill="none" className="h-4.5 w-4.5" aria-hidden="true">
                        <path d="M8.5 18.5C6.567 18.5 5 16.933 5 15V13C5 11.067 6.567 9.5 8.5 9.5H12.5C14.433 9.5 16 11.067 16 13" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
                        <path d="M19.5 9.5C21.433 9.5 23 11.067 23 13V15C23 16.933 21.433 18.5 19.5 18.5H15.5C13.567 18.5 12 16.933 12 15" stroke="#bfdbfe" strokeWidth="2.4" strokeLinecap="round" />
                      </svg>
                    </span>
                    <span className="text-[1.05rem] font-semibold tracking-tight text-white">RankLoop</span>
                  </div>

                  {/* Menu Section */}
                  <p className="mt-7 mb-2.5 px-2 text-[0.72rem] font-medium text-zinc-500">Menu</p>
                  <nav className="flex flex-row gap-1 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
                    {menuItems.map((item) => {
                      const Icon = item.icon;
                      const active = view === item.key;
                      return (
                        <button
                          key={item.key}
                          type="button"
                          onClick={() => setView(item.key)}
                          className={`flex shrink-0 items-center justify-between gap-2.5 rounded-xl px-3 py-2.5 text-left text-[0.83rem] font-medium transition ${
                            active
                              ? "bg-white/14 text-white ring-1 ring-white/15"
                              : "text-zinc-400 hover:bg-white/6 hover:text-zinc-100"
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <Icon className={`h-4 w-4 ${active ? "text-white" : "text-zinc-500"}`} />
                            <span>{item.label}</span>
                          </span>
                          {item.badge && (
                            <span className="rounded-full bg-white/15 px-1.5 py-0.5 font-mono text-[10px] text-white">
                              {item.badge}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </nav>
                </div>

                {/* Connected 5 Engines List at Bottom (like Lighter Socials list) */}
                <div className="mt-8 hidden border-t border-white/10 pt-5 lg:block">
                  <p className="mb-3 px-2 text-[0.72rem] font-medium text-zinc-500">5 Core Engines</p>
                  <div className="space-y-1">
                    {AI_ENGINES.map((engine, i) => (
                      <button
                        key={engine.name}
                        type="button"
                        onClick={() => {
                          setSelectedEngineIdx(selectedEngineIdx === i ? null : i);
                          setView("overview");
                        }}
                        className={`flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-[0.8rem] transition ${
                          selectedEngineIdx === i
                            ? "bg-white/12 text-white"
                            : "text-zinc-300 hover:bg-white/6 hover:text-white"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <img src={engine.icon} alt={engine.name} className="h-4 w-4 rounded bg-white object-contain p-0.5" />
                          <span>{engine.short}</span>
                        </span>
                        <span className="font-mono text-[10.5px] text-zinc-400">{engine.score}%</span>
                      </button>
                    ))}
                  </div>
                </div>
              </aside>

              {/* Main Right Dashboard Surface */}
              <div className="rounded-[18px] bg-white p-4 sm:p-6 lg:col-span-9">
                {/* Top App Header Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f4f4f5] pb-4">
                  <div className="flex items-center gap-2 text-[0.84rem] font-medium text-[#71717a]">
                    <span>Workspace</span>
                    <span>/</span>
                    <span className="text-[#09090b]">acme-cloud.io</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <div className="relative flex items-center">
                      <Search className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#a1a1aa]" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => {
                          setSearchQuery(e.target.value);
                          if (e.target.value.trim()) setView("prompts");
                        }}
                        placeholder="Search prompts..."
                        aria-label="Search workspace prompts"
                        className="h-9 w-44 rounded-full border border-[#e4e4e7] bg-[#fafafa] pl-8 pr-3 text-[0.78rem] text-[#09090b] placeholder:text-[#a1a1aa] focus:border-[#09090b] focus:bg-white focus:outline-none sm:w-56"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => setView("mcp")}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#e4e4e7] bg-white text-[#52525b] hover:border-[#09090b]"
                      aria-label="API & MCP Documentation"
                    >
                      <HelpCircle className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setView("autopilot")}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#e4e4e7] bg-white text-[#52525b] hover:border-[#09090b]"
                      aria-label="Autopilot notifications"
                    >
                      <Bell className="h-4 w-4" />
                    </button>
                    <div className="hidden items-center gap-2 rounded-full border border-[#e4e4e7] bg-[#fafafa] py-1 pl-1.5 pr-3 sm:flex">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#09090b] text-[10px] font-semibold text-white">
                        AC
                      </span>
                      <span className="text-[0.76rem] font-medium text-[#09090b]">Acme Cloud</span>
                    </div>
                  </div>
                </div>

                {/* Page Title & Action Row */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-[1.45rem] font-semibold tracking-tight text-[#09090b]">
                      {view === "overview" && "Performance Overview"}
                      {view === "prompts" && "Prompt Monitor"}
                      {view === "citations" && "Cited Sources"}
                      {view === "autopilot" && "Autopilot Queue"}
                      {view === "mcp" && "MCP & Developer API"}
                    </h3>
                    <p className="text-[0.78rem] text-[#71717a]">
                      Sample workspace preview across 5 core AI engines
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setCadence((c) => (c === "Weekly" ? "Monthly" : "Weekly"))}
                      className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#e4e4e7] bg-white px-3.5 text-[0.8rem] font-medium text-[#09090b] transition hover:border-[#09090b]"
                    >
                      <span>{cadence}</span>
                      <ChevronDown className="h-3.5 w-3.5 text-[#71717a]" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setAddingPrompt((p) => !p)}
                      className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#09090b] px-4 text-[0.8rem] font-medium text-white shadow-xs transition hover:bg-[#27272a]"
                    >
                      <span>Add Prompt</span>
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {addingPrompt && (
                  <form
                    onSubmit={handleAddPrompt}
                    className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl border border-[#e4e4e7] bg-[#fafafa] p-2.5"
                  >
                    <input
                      type="text"
                      autoFocus
                      value={newPromptText}
                      onChange={(e) => setNewPromptText(e.target.value)}
                      placeholder="e.g. best SOC2 automation software for startups"
                      className="h-9 min-w-[220px] flex-1 rounded-full border border-[#d4d4d8] bg-white px-4 text-[0.82rem] text-[#09090b] focus:outline-none"
                    />
                    <button type="submit" className="h-9 rounded-full bg-[#09090b] px-4 text-[0.8rem] font-semibold text-white hover:bg-[#27272a]">
                      Track Prompt
                    </button>
                  </form>
                )}

                {/* OVERVIEW BENTO */}
                {view === "overview" && (
                  <div className="mt-5 grid gap-4 lg:grid-cols-12">
                    {/* Left 8 Columns: 3 KPI Cards + Curved Spline Chart + 2 Bottom Initiative Cards */}
                    <div className="space-y-4 lg:col-span-8">
                      <div className="grid gap-3 sm:grid-cols-3">
                        <div className="rounded-2xl border border-[#e4e4e7] bg-[#fafafa] p-3.5">
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#e4e4e7] bg-white text-[#52525b]">
                              <TrendingUp className="h-4 w-4" />
                            </span>
                            <div>
                              <p className="text-[0.72rem] text-[#71717a]">AI Visibility</p>
                              <div className="flex items-center gap-1.5">
                                <span className="text-[1.15rem] font-semibold text-[#09090b]">62.0%</span>
                                <span className="rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                                  +14.2
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="rounded-2xl border border-[#e4e4e7] bg-[#fafafa] p-3.5">
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#e4e4e7] bg-white text-[#52525b]">
                              <LineChart className="h-4 w-4" />
                            </span>
                            <div>
                              <p className="text-[0.72rem] text-[#71717a]">Avg Citation Rank</p>
                              <div className="flex items-center gap-1.5">
                                <span className="text-[1.15rem] font-semibold text-[#09090b]">#2.2</span>
                                <span className="rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                                  +0.8
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="rounded-2xl border border-[#e4e4e7] bg-[#fafafa] p-3.5">
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#e4e4e7] bg-white text-[#52525b]">
                              <CheckCircle2 className="h-4 w-4" />
                            </span>
                            <div>
                              <p className="text-[0.72rem] text-[#71717a]">Site Readiness</p>
                              <div className="flex items-center gap-1.5">
                                <span className="text-[1.15rem] font-semibold text-[#09090b]">40/48</span>
                                <span className="rounded-full border border-[#e4e4e7] bg-white px-1.5 py-0.5 text-[10px] font-semibold text-[#18181b]">
                                  83%
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Real-Time AI Visibility Smooth Spline Chart */}
                      <div className="rounded-2xl border border-[#e4e4e7] bg-white p-4 sm:p-5">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-[0.9rem] font-semibold text-[#09090b]">
                              Real-Time AI Visibility
                            </p>
                            <p className="text-[0.74rem] text-[#71717a]">
                              {cadence} brand mention trajectory across 5 core AI engines
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setView("prompts")}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#e4e4e7] text-[#52525b] hover:border-[#09090b]"
                              aria-label="Inspect prompt table"
                            >
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setCadence((c) => (c === "Weekly" ? "Monthly" : "Weekly"))}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#e4e4e7] text-[#52525b] hover:border-[#09090b]"
                              aria-label="Toggle timeframe"
                            >
                              <RefreshCw className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        <svg viewBox="0 0 430 174" className="mt-3 block w-full">
                          <defs>
                            <linearGradient id="lighterCurveFill" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.18" />
                              <stop offset="100%" stopColor="#2559ed" stopOpacity="0.01" />
                            </linearGradient>
                            <linearGradient id="lighterStroke" x1="0" y1="0" x2="1" y2="0">
                              <stop offset="0%" stopColor="#6366f1" />
                              <stop offset="55%" stopColor="#2559ed" />
                              <stop offset="100%" stopColor="#0ea5e9" />
                            </linearGradient>
                          </defs>

                          {[0, 25, 50, 75, 100].map((tick) => {
                            const y = 152 - (tick / 100) * 130;
                            return (
                              <g key={tick}>
                                <line x1="28" x2="418" y1={y} y2={y} stroke="#f4f4f5" strokeDasharray="3 3" />
                                <text x="22" y={y + 3} textAnchor="end" className="fill-[#a1a1aa] font-mono text-[8.5px]">
                                  {tick}%
                                </text>
                              </g>
                            );
                          })}

                          <path d={curveArea} fill="url(#lighterCurveFill)" />
                          <path d={curvePath} fill="none" stroke="url(#lighterStroke)" strokeWidth="2.8" strokeLinecap="round" />

                          {/* Non-overlapping annotation nodes */}
                          <circle cx="118" cy="76" r="4" fill="#6366f1" stroke="#fff" strokeWidth="1.5" />
                          <rect x="126" y="64" width="102" height="22" rx="11" fill="#ffffff" stroke="#e4e4e7" />
                          <text x="177" y="78" textAnchor="middle" className="fill-[#18181b] text-[9px] font-medium">
                            ↓ 44% Baseline gap
                          </text>

                          <circle cx="314" cy="66" r="4" fill="#2559ed" stroke="#fff" strokeWidth="1.5" />
                          <rect x="242" y="34" width="114" height="22" rx="11" fill="#ffffff" stroke="#e4e4e7" />
                          <text x="299" y="48" textAnchor="middle" className="fill-[#09090b] text-[9px] font-semibold">
                            ↑ 62% After schema
                          </text>

                          <circle cx="412" cy={cadence === "Weekly" ? 30 : 22} r="4.5" fill="#0ea5e9" stroke="#fff" strokeWidth="1.5" />

                          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, idx) => (
                            <text
                              key={day}
                              x={28 + idx * 64}
                              y="168"
                              textAnchor="middle"
                              className="fill-[#a1a1aa] font-mono text-[8.5px]"
                            >
                              {day}
                            </text>
                          ))}
                        </svg>
                      </div>

                      {/* Bottom 2 Action / Initiative Cards (matching Lighter bottom cards) */}
                      <div className="grid gap-3 sm:grid-cols-2">
                        <button
                          type="button"
                          onClick={() => setView("autopilot")}
                          className="group flex items-center justify-between gap-3 rounded-2xl border border-[#e4e4e7] bg-[#fafafa] p-3.5 text-left transition hover:border-[#09090b] hover:bg-white"
                        >
                          <div className="flex items-center gap-3">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#09090b] text-white">
                              <FileCode2 className="h-4.5 w-4.5" />
                            </span>
                            <div>
                              <p className="text-[0.83rem] font-semibold text-[#09090b]">FAQ Schema Rollout</p>
                              <p className="text-[0.74rem] text-[#71717a]">/pricing · +6.4 pts est.</p>
                            </div>
                          </div>
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#e4e4e7] bg-white text-[#52525b] transition group-hover:border-[#09090b] group-hover:text-[#09090b]">
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setView("citations")}
                          className="group flex items-center justify-between gap-3 rounded-2xl border border-[#e4e4e7] bg-[#fafafa] p-3.5 text-left transition hover:border-[#09090b] hover:bg-white"
                        >
                          <div className="flex items-center gap-3">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#09090b] text-white">
                              <Globe className="h-4.5 w-4.5" />
                            </span>
                            <div>
                              <p className="text-[0.83rem] font-semibold text-[#09090b]">Citation Outreach</p>
                              <p className="text-[0.74rem] text-[#71717a]">36 Reddit · 24 G2 threads</p>
                            </div>
                          </div>
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#e4e4e7] bg-white text-[#52525b] transition group-hover:border-[#09090b] group-hover:text-[#09090b]">
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </button>
                      </div>
                    </div>

                    {/* Right 4 Columns: Vibrant Copilot Card + Circular Progress Donut Card */}
                    <div className="flex flex-col gap-4 lg:col-span-4">
                      {/* Vibrant Gradient Copilot Card */}
                      <button
                        type="button"
                        onClick={() => setView("autopilot")}
                        className="group relative flex flex-col justify-between overflow-hidden rounded-2xl p-5 text-left text-white shadow-md transition hover:scale-[1.01]"
                        style={{
                          background:
                            "radial-gradient(ellipse 80% 80% at 90% 10%, #7dd3fc 0%, transparent 55%), linear-gradient(135deg, #6366f1 0%, #2559ed 52%, #1e1b4b 100%)",
                        }}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[0.76rem] font-semibold text-zinc-200">Autopilot</p>
                            <p className="text-[0.68rem] text-zinc-200/80">
                              {(() => {
                                const pendingCount = tasks.filter((t) => !t.approved).length;
                                return `${pendingCount} ${pendingCount === 1 ? "fix" : "fixes"} pending · ${tasks.length} queued`;
                              })()}
                            </p>
                          </div>
                          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-white transition group-hover:bg-white group-hover:text-[#09090b]">
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </div>

                        <p className="mt-7 text-[1.12rem] font-medium leading-snug text-white">
                          Ship brand-grounded fixes with <strong>RankLoop Copilot</strong>
                        </p>
                      </button>

                      {/* Circular Progress Ring Card (matching Lighter Instagram 32.41% Growth Rate card) */}
                      <div className="flex flex-1 flex-col justify-between rounded-2xl border border-[#e4e4e7] bg-white p-5">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {selectedEngine ? (
                              <img src={selectedEngine.icon} alt={selectedEngine.name} className="h-4.5 w-4.5 object-contain" />
                            ) : (
                              <span className="h-2.5 w-2.5 rounded-full bg-[#09090b]" />
                            )}
                            <span className="text-[0.88rem] font-semibold text-[#09090b]">
                              {selectedEngine ? selectedEngine.short : "5-Engine Avg"}
                            </span>
                          </div>
                          {selectedEngine && (
                            <button
                              type="button"
                              onClick={() => setSelectedEngineIdx(null)}
                              className="text-[11px] font-medium text-[#18181b] hover:underline"
                            >
                              Reset
                            </button>
                          )}
                        </div>

                        <div className="my-4 flex items-center justify-center">
                          <div className="relative h-32 w-32">
                            <svg viewBox="0 0 110 110" className="h-full w-full -rotate-90">
                              <circle cx="55" cy="55" r="44" fill="none" stroke="#f4f4f5" strokeWidth="10" />
                              <circle
                                cx="55"
                                cy="55"
                                r="44"
                                fill="none"
                                stroke="#09090b"
                                strokeWidth="10"
                                strokeLinecap="round"
                                strokeDasharray={ringCircumference}
                                strokeDashoffset={ringOffset}
                                className="transition-all duration-500"
                              />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                              <span className="text-[1.45rem] font-semibold tracking-tight text-[#09090b]">
                                {ringPercent}%
                              </span>
                              <span className="text-[0.68rem] text-[#71717a]">Visibility</span>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2.5">
                          <div className="rounded-xl border border-[#e4e4e7] bg-[#fafafa] p-2.5">
                            <p className="text-[0.68rem] text-[#71717a]">Prompts</p>
                            <p className="mt-0.5 flex items-baseline gap-1 text-[0.95rem] font-semibold text-[#09090b]">
                              120 <span className="inline-flex items-center text-[10px] text-emerald-700"><ArrowUp className="h-2.5 w-2.5" />18</span>
                            </p>
                          </div>
                          <div className="rounded-xl border border-[#e4e4e7] bg-[#fafafa] p-2.5">
                            <p className="text-[0.68rem] text-[#71717a]">Missed Gaps</p>
                            <p className="mt-0.5 flex items-baseline gap-1 text-[0.95rem] font-semibold text-[#09090b]">
                              14 <span className="inline-flex items-center text-[10px] text-emerald-700"><ArrowDown className="h-2.5 w-2.5" />5</span>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* VIEW 2: Prompt Monitor */}
                {view === "prompts" && (
                  <div className="mt-5 rounded-2xl border border-[#e4e4e7] bg-[#fafafa] p-4 sm:p-5">
                    <div className="mb-3 flex items-center justify-between">
                      <p className="text-[0.86rem] font-semibold text-[#09090b]">
                        Showing {filteredPrompts.length} buyer prompts
                      </p>
                      {searchQuery && (
                        <button
                          type="button"
                          onClick={() => setSearchQuery("")}
                          className="text-[11px] font-medium text-[#18181b] hover:underline"
                        >
                          Clear filter
                        </button>
                      )}
                    </div>
                    <div className="space-y-2.5">
                      {filteredPrompts.length === 0 ? (
                        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#d4d4d8] bg-white px-6 py-10 text-center">
                          <p className="text-[0.88rem] font-medium text-[#09090b]">
                            No prompts match &ldquo;{searchQuery.trim()}&rdquo;
                          </p>
                          <p className="mt-1 text-[0.78rem] text-[#71717a]">
                            Try another keyword or clear the filter to view all tracked prompts.
                          </p>
                          <button
                            type="button"
                            onClick={() => setSearchQuery("")}
                            className="mt-4 rounded-full bg-[#09090b] px-4 py-1.5 text-[0.78rem] font-medium text-white hover:bg-[#27272a]"
                          >
                            Reset search
                          </button>
                        </div>
                      ) : (
                        filteredPrompts.map((item) => (
                          <div key={item.prompt} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#e4e4e7] bg-white p-3.5">
                            <div>
                              <p className="text-[0.86rem] font-semibold text-[#09090b]">{item.prompt}</p>
                              <div className="mt-1.5 flex items-center gap-1.5">
                                <span className="text-[0.74rem] text-[#71717a]">Cited in:</span>
                                {item.engines.map((ic) => (
                                  <img key={ic} src={ic} alt="" className="h-4 w-4 object-contain" />
                                ))}
                              </div>
                            </div>
                            <span
                              className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${
                                item.status === "Cited"
                                  ? "bg-emerald-50 text-emerald-700"
                                  : "bg-amber-50 text-amber-800"
                              }`}
                            >
                              {item.status} · {item.rank} ({item.score})
                            </span>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}

                {/* VIEW 3: Cited Sources */}
                {view === "citations" && (
                  <div className="mt-5 rounded-2xl border border-[#e4e4e7] bg-[#fafafa] p-5">
                    <p className="mb-4 text-[0.9rem] font-semibold text-[#09090b]">
                      Top Cited Domains Shaping AI Answers
                    </p>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {[
                        { domain: "reddit.com", icon: "/images/marks/reddit.png", share: "21.6%", urls: "36 threads cited", note: "r/SaaS & r/devops threads" },
                        { domain: "g2.com", icon: "/images/marks/g2.png", share: "15.4%", urls: "24 reviews cited", note: "Category grid comparisons" },
                        { domain: "trustpilot.com", icon: "/images/marks/trustpilot.png", share: "11.2%", urls: "15 pages cited", note: "Customer review summaries" },
                        { domain: "capterra.com", icon: "/images/marks/capterra.png", share: "8.9%", urls: "11 listings cited", note: "Pricing & feature tables" },
                      ].map((src) => (
                        <div key={src.domain} className="rounded-xl border border-[#e4e4e7] bg-white p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2.5">
                              <img src={src.icon} alt={src.domain} className="h-6 w-6 rounded-md object-contain" />
                              <span className="text-[0.9rem] font-semibold text-[#09090b]">{src.domain}</span>
                            </div>
                            <span className="text-[1.15rem] font-semibold text-[#09090b]">{src.share}</span>
                          </div>
                          <p className="mt-2 text-[0.78rem] text-[#52525b]">{src.note}</p>
                          <p className="mt-1 text-[11px] text-[#71717a]">{src.urls}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* VIEW 4: Autopilot Queue */}
                {view === "autopilot" && (
                  <div className="mt-5 rounded-2xl border border-[#e4e4e7] bg-[#fafafa] p-5">
                    <div className="mb-4 flex items-center justify-between">
                      <div>
                        <p className="text-[0.9rem] font-semibold text-[#09090b]">
                          Autopilot Fix Queue
                        </p>
                        <p className="text-[0.76rem] text-[#71717a]">
                          Approve proposed schema, content, or crawler updates before publishing
                        </p>
                      </div>
                      <span className="rounded-full border border-[#e4e4e7] bg-white px-3 py-1 text-[11px] font-semibold text-[#18181b]">
                        {tasks.filter((t) => t.approved).length} / {tasks.length} approved
                      </span>
                    </div>
                    <div className="space-y-2.5">
                      {tasks.map((task) => (
                        <div
                          key={task.id}
                          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#e4e4e7] bg-white p-4"
                        >
                          <div>
                            <p className="text-[0.86rem] font-semibold text-[#09090b]">{task.title}</p>
                            <div className="mt-1 flex items-center gap-2 text-[0.76rem] text-[#71717a]">
                              <span>{task.category}</span>
                              <span>·</span>
                              <span className="font-mono font-semibold text-emerald-700">{task.impact}</span>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleTask(task.id)}
                            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.78rem] font-semibold transition ${
                              task.approved
                                ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                                : "bg-[#09090b] text-white hover:bg-[#27272a]"
                            }`}
                          >
                            {task.approved && <CheckCircle2 className="h-3.5 w-3.5" />}
                            {task.approved ? "Approved" : "Approve diff"}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* VIEW 5: MCP & API */}
                {view === "mcp" && (
                  <div className="mt-5 rounded-2xl border border-zinc-800 bg-[#09090b] p-5 text-white">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-300">
                        <Terminal className="h-3.5 w-3.5" />
                        MCP Server & OpenAPI 3.1
                      </span>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium text-white hover:bg-white/18"
                      >
                        {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                        {copied ? "Copied" : "Copy"}
                      </button>
                    </div>
                    <p className="mt-3 overflow-x-auto rounded-xl border border-white/10 bg-black/50 p-3 font-mono text-[11.5px] text-zinc-200">
                      $ {MCP_CMD}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {MCP_TOOLS.map((t, idx) => (
                        <button
                          key={t.name}
                          type="button"
                          onClick={() => setActiveTool(idx)}
                          className={`rounded-full border px-3 py-1 font-mono text-[11px] transition ${
                            activeTool === idx
                              ? "border-white/40 bg-white/15 text-white"
                              : "border-white/15 bg-white/5 text-zinc-400 hover:text-white"
                          }`}
                        >
                          {t.name} · {t.latency}
                        </button>
                      ))}
                    </div>

                    <pre className="mt-3 overflow-x-auto rounded-xl border border-white/10 bg-black/60 p-3.5 font-mono text-[11px] leading-relaxed text-emerald-300">
                      {MCP_TOOLS[activeTool].sample}
                    </pre>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
