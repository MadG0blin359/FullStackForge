import React, { useState } from "react";
import { Link } from "react-scroll";
import { trackEvent } from "../lib/analytics";
import {
  Activity,
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Cpu,
  ExternalLink,
  Gauge,
  Globe,
  GraduationCap,
  Layers,
  LayoutDashboard,
  MapPin,
  Server,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const EXPERIENCES = [
  {
    id: "flyrank",
    role: "Backend Engineer Intern",
    company: "FlyRank AI",
    location: "Chicago, Illinois, USA (Remote)",
    shortLocation: "Chicago, IL • Remote",
    period: "July 2026 – Sept. 2026",
    type: "Internship",
    domain: "Distributed APIs & Systems",
    summary:
      "Architected high-concurrency REST APIs, Redis caching & auth layers, asynchronous media workers, and hardened public ingestion pipelines.",
    headlineMetric: "~94% Latency Cut",
    deliverables: [
      {
        id: "task-api",
        title: "Task Management API",
        subtitle: "Auth, Redis Caching & Pooling",
        icon: Server,
        metrics: [
          { label: "Read Latency", value: "~94% Cut", detail: "80 ms → 5 ms" },
          { label: "Concurrency", value: "5,000+", detail: "PgBouncer Clients" },
          { label: "Docker Image", value: "~60%", detail: "Smaller Multi-Stage" },
        ],
        highlights: [
          "Implemented stateless JWT authentication via Supabase with strict HttpOnly cookies and a cryptographically signed Double-Submit Cookie pattern to eliminate XSS token-theft and CSRF risks.",
          "Built an O(1) Redis token denylist for immediate JWT revocation alongside a cache-aside layer that reduced read latency by ~94% (80 ms → 5 ms).",
          "Configured PostgreSQL with PgBouncer connection pooling to sustain 5,000+ concurrent client connections while minimizing database memory overhead.",
          "Containerized the service with multi-stage Docker builds (~60% smaller image; local setup under 2 minutes) and documented 12+ endpoints with Swagger UI and strict JSON schemas.",
        ],
        technologies: [
          "Node.js",
          "Express",
          "PostgreSQL",
          "Redis",
          "PgBouncer",
          "Supabase",
          "Docker",
          "Swagger UI",
        ],
      },
      {
        id: "media-pipeline",
        title: "Media Processing Pipeline",
        subtitle: "Async Sharp Workers & SSE",
        icon: Cpu,
        metrics: [
          { label: "Server Upload RAM", value: "0 MB", detail: "Presigned Direct URLs" },
          { label: "Variants", value: "3x WebP", detail: "Off-Thread Sharp" },
          { label: "Progress Feed", value: "Live SSE", detail: "202 Accepted Flow" },
        ],
        highlights: [
          "Designed direct-to-storage uploads via presigned Supabase Storage URLs, eliminating server RAM overhead and returning immediate 202 Accepted tracking responses.",
          "Built an asynchronous Sharp worker pipeline generating three WebP size variants off the main thread while streaming real-time progress via Server-Sent Events (SSE).",
          "Secured private assets with magic-byte file-type validation, per-IP rate limiting, and HMAC-signed URLs with 1-hour expiry.",
          "Added a scheduled GitHub Actions health-check workflow (every 3 days) to keep deployed services continuously responsive.",
        ],
        technologies: [
          "Node.js",
          "Express",
          "Sharp",
          "Supabase",
          "Server-Sent Events",
          "HMAC",
          "GitHub Actions",
          "Render",
        ],
      },
      {
        id: "lead-capture",
        title: "Embeddable Lead-Capture Platform",
        subtitle: "Cross-Origin Widget & Geo Engine",
        icon: Globe,
        metrics: [
          { label: "Widget Delivery", value: "1-Line", detail: "Cached JS Bundle" },
          { label: "Payload Guard", value: "Zod 4xx", detail: "Zero 500 Leaks" },
          { label: "Geo Resilience", value: "3-Tier", detail: "Fallback Chain" },
        ],
        highlights: [
          "Built a cross-origin embed-snippet engine that injects customizable forms through a single-line JavaScript bundle served with long-lived Cache-Control headers.",
          "Hardened the public ingestion API with Zod schema validation (malformed payloads return 4xx, never 500), per-IP burst rate limiting, and a honeypot spam guard.",
          "Implemented a three-tier geolocation fallback chain (ipstack → ip-api.com → ipapi.co) for resilient lead enrichment.",
        ],
        technologies: [
          "TypeScript",
          "Node.js",
          "Redux",
          "Firebase",
          "Zod",
          "Render",
        ],
      },
    ],
  },
  {
    id: "elevvo",
    role: "Frontend React Intern",
    company: "Elevvo Pathways",
    location: "Cairo, Egypt (Remote)",
    shortLocation: "Cairo, EG • Remote",
    period: "Sept. 2025 – Oct. 2025",
    type: "Internship",
    domain: "Design Systems & Performance UI",
    summary:
      "Translated Figma systems into multi-theme React dashboards, Chart.js analytics suites, and animation-rich SaaS landing pages.",
    headlineMetric: "98+ Lighthouse",
    deliverables: [
      {
        id: "pm-dashboard",
        title: "Project Management Dashboard",
        subtitle: "Multi-Theme Admin & Analytics",
        icon: LayoutDashboard,
        metrics: [
          { label: "Lighthouse", value: "98+", detail: "Performance & A11y" },
          { label: "Initial Load", value: "<0.8s", detail: "Code-Split Routes" },
          { label: "Bundle Size", value: "-30%", detail: "Tree-Shaken Build" },
        ],
        highlights: [
          "Built a comprehensive admin dashboard for team, task, budget, and risk management from scratch using React, React Router, and Tailwind CSS.",
          "Translated Figma design specifications into reusable multi-theme UI components paired with 5 integrated Chart.js visualization modules.",
          "Achieved a 98+ Google Lighthouse score, sub-0.8s load times, and reduced client bundle size by 30% through code splitting and tree shaking; deployed on Vercel.",
        ],
        technologies: [
          "React",
          "React Router",
          "Tailwind CSS",
          "Chart.js",
          "Figma",
          "Vercel",
        ],
      },
      {
        id: "streamer-landing",
        title: "Streamer SaaS Landing Page",
        subtitle: "Motion UI & Responsive Layout",
        icon: Sparkles,
        metrics: [
          { label: "Styling", value: "TW v4.1", detail: "Modern Utility Tokens" },
          { label: "Motion", value: "Framer", detail: "Scroll-Linked Choreography" },
          { label: "Hosting", value: "Vercel", detail: "Production Deployed" },
        ],
        highlights: [
          "Developed a responsive, animated SaaS landing page using React, Tailwind CSS v4.1, and Framer Motion with smooth scroll-based interactions.",
          "Engineered reusable, composable UI sections matching Figma visual specs across desktop and mobile viewports.",
        ],
        technologies: [
          "React",
          "Tailwind CSS v4.1",
          "Framer Motion",
          "Figma",
          "Vercel",
        ],
      },
    ],
  },
];

const IMPACT_METRICS = [
  {
    label: "Read Latency Cut",
    value: "~94%",
    sub: "80ms → 5ms via Redis",
  },
  {
    label: "Concurrent Clients",
    value: "5,000+",
    sub: "PgBouncer Pool",
  },
  {
    label: "Lighthouse Score",
    value: "98+",
    sub: "Sub-0.8s & -30% Bundle",
  },
];

const RoleDossierPanel = ({
  experience,
  activeDeliverableIdx,
  onSelectDeliverable,
}) => {
  const safeIndex =
    activeDeliverableIdx >= 0 &&
    activeDeliverableIdx < experience.deliverables.length
      ? activeDeliverableIdx
      : 0;
  const activeDeliverable = experience.deliverables[safeIndex];
  const DeliverableIcon = activeDeliverable.icon;

  return (
    <div className="rounded-2xl bg-card/75 backdrop-blur-md border border-border/80 shadow-[0_12px_40px_rgba(0,0,0,0.22)] overflow-hidden text-left transition-all duration-300">
      {/* Dossier Header */}
      <div className="p-5 sm:p-6 md:p-7 border-b border-border/70 bg-gradient-to-br from-primary/[0.08] via-card/60 to-transparent">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="space-y-1.5 text-left">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-primary/15 text-primary border border-primary/25">
                <Briefcase size={12} />
                {experience.company}
              </span>
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-background/70 text-muted-foreground border border-border">
                {experience.type}
              </span>
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                {experience.headlineMetric}
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight pt-1">
              {experience.role}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
              {experience.summary}
            </p>
          </div>

          <div className="flex flex-row sm:flex-col sm:items-end gap-3 sm:gap-1.5 text-xs text-muted-foreground shrink-0 pt-1">
            <span className="inline-flex items-center gap-1.5 font-medium text-foreground/90">
              <Calendar size={13} className="text-primary shrink-0" />
              {experience.period}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={13} className="text-primary/80 shrink-0" />
              {experience.location}
            </span>
          </div>
        </div>
      </div>

      {/* Interactive System Deliverables Switcher */}
      <div className="p-5 sm:p-6 md:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-foreground/85">
            <Layers size={14} className="text-primary" />
            <span>Shipped Systems & Deliverables</span>
          </div>
          <span className="text-xs text-muted-foreground font-mono">
            {safeIndex + 1} / {experience.deliverables.length} selected
          </span>
        </div>

        {/* Deliverable Tabs */}
        <div
          role="tablist"
          aria-label={`${experience.company} deliverables`}
          className={`grid grid-cols-1 gap-2.5 ${
            experience.deliverables.length === 2
              ? "sm:grid-cols-2"
              : "sm:grid-cols-3"
          }`}
        >
          {experience.deliverables.map((item, idx) => {
            const TabIcon = item.icon;
            const isSelected = idx === safeIndex;

            return (
              <button
                key={item.id}
                id={`tab-${experience.id}-${item.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`panel-${experience.id}-${item.id}`}
                onClick={() => onSelectDeliverable(experience.id, idx)}
                className={`group relative text-left p-3.5 rounded-xl border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isSelected
                    ? "bg-primary/12 border-primary/55 shadow-[0_0_20px_rgba(139,92,246,0.14)]"
                    : "bg-background/45 border-border/80 hover:border-primary/35 hover:bg-background/75"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div
                    className={`p-2 rounded-lg transition-colors ${
                      isSelected
                        ? "bg-primary text-primary-foreground"
                        : "bg-primary/10 text-primary group-hover:bg-primary/20"
                    }`}
                  >
                    <TabIcon size={15} />
                  </div>
                  <ChevronRight
                    size={15}
                    className={`mt-1 transition-transform duration-200 ${
                      isSelected
                        ? "text-primary translate-x-0.5"
                        : "text-muted-foreground/60 group-hover:translate-x-0.5"
                    }`}
                  />
                </div>
                <p
                  className={`text-sm font-semibold mt-2.5 leading-snug ${
                    isSelected ? "text-foreground" : "text-foreground/85"
                  }`}
                >
                  {item.title}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                  {item.subtitle}
                </p>
                {isSelected && (
                  <span className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-primary" />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Deliverable Architecture Detail */}
        <div
          key={`${experience.id}-${activeDeliverable.id}`}
          id={`panel-${experience.id}-${activeDeliverable.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${experience.id}-${activeDeliverable.id}`}
          className="rounded-xl bg-background/55 border border-border/80 p-4 sm:p-5 space-y-5 text-left"
        >
          {/* Top Bar: Deliverable Title & Quantitative Impact Badges */}
          <div className="flex flex-col gap-4 pb-4 border-b border-border/60">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-primary/15 text-primary border border-primary/20">
                <DeliverableIcon size={17} />
              </div>
              <div>
                <h4 className="text-base sm:text-lg font-bold text-foreground">
                  {activeDeliverable.title}
                </h4>
                <p className="text-xs text-muted-foreground">
                  {activeDeliverable.subtitle}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {activeDeliverable.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="px-3.5 py-2.5 rounded-lg bg-card/80 border border-border/80 flex items-center justify-between sm:block text-left"
                >
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {metric.label}
                    </p>
                    <p className="text-base font-bold text-primary font-mono mt-0.5">
                      {metric.value}
                    </p>
                  </div>
                  <p className="text-[11px] text-muted-foreground/90 sm:mt-0.5">
                    {metric.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Architecture Highlights */}
          <div className="space-y-3 text-left">
            <p className="text-xs font-semibold text-foreground/85 flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-primary" />
              Architecture & Engineering Execution
            </p>
            <ul className="space-y-2.5 text-left">
              {activeDeliverable.highlights.map((bullet, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed text-left"
                >
                  <CheckCircle2
                    size={15}
                    className="text-primary mt-1 shrink-0"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Domain Tech Chips */}
          <div className="pt-3 border-t border-border/60 flex flex-wrap items-center gap-1.5 text-left">
            <span className="text-xs text-muted-foreground mr-1.5">Stack:</span>
            {activeDeliverable.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md bg-primary/10 text-primary/90 border border-primary/15 text-xs font-medium hover:bg-primary/15 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const About = () => {
  const [activeRoleId, setActiveRoleId] = useState(EXPERIENCES[0].id);
  const [viewMode, setViewMode] = useState("timeline"); // "timeline" | "focused"
  const [deliverablesByRole, setDeliverablesByRole] = useState({
    flyrank: 0,
    elevvo: 0,
  });

  const activeExperience =
    EXPERIENCES.find((exp) => exp.id === activeRoleId) ?? EXPERIENCES[0];

  const handleSelectDeliverable = (roleId, deliverableIdx) => {
    const experience = EXPERIENCES.find((exp) => exp.id === roleId);
    const deliverableTitle = experience?.deliverables[deliverableIdx]?.title;
    if (deliverableTitle) {
      trackEvent("experience_deliverable_select", {
        company_id: roleId,
        deliverable: deliverableTitle,
      });
    }
    setDeliverablesByRole((prev) => ({
      ...prev,
      [roleId]: deliverableIdx,
    }));
  };

  const handleViewModeChange = (mode) => {
    trackEvent("experience_view_mode", { mode });
    setViewMode(mode);
  };

  const handleRoleSelect = (exp) => {
    trackEvent("experience_role_select", {
      company: exp.company,
      role: exp.role,
    });
    setActiveRoleId(exp.id);
  };

  return (
    <section
      id="about"
      className="py-24 px-4 relative min-h-dvh z-10 flex items-center"
    >
      <div className="container mx-auto max-w-6xl">
        {/* Section Header (Centered) */}
        <div className="text-center mb-12 md:mb-14">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Work <span className="text-primary">Experience</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            Shipping high-concurrency backend APIs, caching & streaming
            pipelines, and performance-tuned React interfaces.
          </p>
        </div>

        {/* Career Explorer Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 text-left">
          <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
            <span className="inline-flex h-2 w-2 rounded-full bg-primary shadow-[0_0_10px_hsl(var(--primary))]" />
            <span className="font-medium text-foreground">
              Interactive Career Explorer
            </span>
            <span className="hidden sm:inline text-border">•</span>
            <span className="hidden sm:inline text-xs">
              Select a role & deliverable to inspect architecture
            </span>
          </div>

          {/* Full Timeline vs Focused Role Toggle */}
          <div
            role="group"
            aria-label="Experience view mode"
            className="inline-flex self-start sm:self-auto p-1 rounded-xl bg-card/80 border border-border/80"
          >
            <button
              type="button"
              onClick={() => handleViewModeChange("timeline")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 cursor-pointer ${
                viewMode === "timeline"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              All Timeline
            </button>
            <button
              type="button"
              onClick={() => handleViewModeChange("focused")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 cursor-pointer ${
                viewMode === "focused"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Focused Role
            </button>
          </div>
        </div>

        {/* Explorer Body */}
        {viewMode === "focused" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Mobile / Tablet Role Selector Pills */}
            <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-3">
              {EXPERIENCES.map((exp) => {
                const isActive = exp.id === activeExperience.id;
                return (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => handleRoleSelect(exp)}
                    className={`text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-primary/12 border-primary/60 shadow-[0_0_24px_rgba(139,92,246,0.16)]"
                        : "bg-card/65 border-border hover:border-primary/35"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-primary">
                        {exp.company}
                      </span>
                      <span className="text-[11px] font-mono text-muted-foreground">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-foreground mt-1">
                      {exp.role}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {exp.shortLocation}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Desktop Vertical Interactive Timeline Rail */}
            <aside className="hidden lg:block lg:col-span-4 space-y-5 text-left">
              <div className="relative pl-7 space-y-4">
                {/* Continuous Vertical Rail */}
                <div
                  aria-hidden="true"
                  className="absolute left-2.5 top-6 bottom-6 w-px bg-border"
                />

                {EXPERIENCES.map((exp, idx) => {
                  const isActive = exp.id === activeExperience.id;
                  return (
                    <div key={exp.id} className="relative">
                      {/* Rail Node */}
                      <span
                        aria-hidden="true"
                        className={`absolute -left-7 top-6 flex h-5 w-5 items-center justify-center rounded-full border transition-all duration-300 ${
                          isActive
                            ? "bg-primary/20 border-primary shadow-[0_0_14px_rgba(139,92,246,0.65)] scale-110"
                            : "bg-card border-border"
                        }`}
                      >
                        <span
                          className={`h-2 w-2 rounded-full transition-colors ${
                            isActive ? "bg-primary" : "bg-muted-foreground/50"
                          }`}
                        />
                      </span>

                      <button
                        type="button"
                        onClick={() => handleRoleSelect(exp)}
                        className={`w-full text-left p-5 rounded-2xl border transition-all duration-250 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                          isActive
                            ? "bg-card/90 border-primary/60 shadow-[0_10px_30px_rgba(139,92,246,0.14)] translate-x-1"
                            : "bg-card/45 border-border/80 hover:border-primary/35 hover:bg-card/70"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span
                            className={`font-semibold ${
                              isActive ? "text-primary" : "text-primary/80"
                            }`}
                          >
                            {exp.company}
                          </span>
                          <span className="font-mono text-[11px] text-muted-foreground">
                            0{idx + 1}
                          </span>
                        </div>

                        <h3 className="text-base font-bold text-foreground mt-1.5">
                          {exp.role}
                        </h3>

                        <div className="mt-2.5 space-y-1 text-xs text-muted-foreground">
                          <p className="flex items-center gap-1.5">
                            <Calendar size={12} className="text-primary/75" />
                            {exp.period}
                          </p>
                          <p className="flex items-center gap-1.5">
                            <MapPin size={12} className="text-primary/75" />
                            {exp.shortLocation}
                          </p>
                        </div>

                        <div className="mt-3 pt-3 border-t border-border/60 flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">
                            {exp.deliverables.length} system deliverables
                          </span>
                          <span
                            className={`font-medium inline-flex items-center gap-1 ${
                              isActive ? "text-primary" : "text-foreground/70"
                            }`}
                          >
                            {isActive ? "Inspecting" : "Inspect"}
                            <ChevronRight size={13} />
                          </span>
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Engineering Profile Card anchored cleanly under rail */}
              <div className="p-5 rounded-2xl bg-card/55 border border-border/80 space-y-3 text-left">
                <div className="flex items-center gap-2 text-xs font-semibold text-foreground/90">
                  <Activity size={14} className="text-primary" />
                  <span>Engineering Focus</span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Specializing in resilient backend systems—stateless auth,
                  Redis caching, connection pooling, async workers—paired with
                  fast, accessible React frontends.
                </p>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div className="p-2.5 rounded-lg bg-background/60 border border-border/70">
                    <p className="text-sm font-bold text-foreground font-mono">
                      5 Systems
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Shipped in production
                    </p>
                  </div>
                  <div className="p-2.5 rounded-lg bg-background/60 border border-border/70">
                    <p className="text-sm font-bold text-foreground font-mono">
                      US & EG
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Remote engineering teams
                    </p>
                  </div>
                </div>
              </div>
            </aside>

            {/* Active Role Dossier */}
            <div className="lg:col-span-8">
              <RoleDossierPanel
                experience={activeExperience}
                activeDeliverableIdx={
                  deliverablesByRole[activeExperience.id] ?? 0
                }
                onSelectDeliverable={handleSelectDeliverable}
              />
            </div>
          </div>
        ) : (
          /* Full Chronological Timeline View */
          <div className="relative pl-6 sm:pl-9 space-y-8 text-left">
            <div
              aria-hidden="true"
              className="absolute left-2 sm:left-3.5 top-8 bottom-8 w-px bg-gradient-to-b from-primary via-primary/40 to-border"
            />
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-6 sm:-left-9 top-7 flex h-4 w-4 sm:h-5 sm:w-5 items-center justify-center rounded-full bg-primary/20 border border-primary shadow-[0_0_12px_rgba(139,92,246,0.55)]"
                >
                  <span className="h-2 w-2 rounded-full bg-primary" />
                </span>
                <RoleDossierPanel
                  experience={exp}
                  activeDeliverableIdx={deliverablesByRole[exp.id] ?? 0}
                  onSelectDeliverable={handleSelectDeliverable}
                />
              </div>
            ))}
          </div>
        )}

        {/* Supporting Bento Foundation Strip */}
        <div className="mt-10 space-y-5">
          {/* Band 1: Full-width Production Impact Strip */}
          <div className="w-full p-5 sm:p-6 rounded-2xl bg-card/65 backdrop-blur-sm border border-border/80 hover:border-primary/35 transition-colors text-left">
            <div className="flex flex-wrap items-center justify-between gap-2 text-left">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Gauge size={16} className="text-primary shrink-0" />
                <span>Production Impact</span>
              </div>
              <span className="text-xs text-muted-foreground">
                Verified Benchmarks
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
              {IMPACT_METRICS.map((item) => (
                <div
                  key={item.label}
                  className="p-4 rounded-xl bg-background/55 border border-border/75 text-left"
                >
                  <p className="text-xl sm:text-2xl font-bold text-primary font-mono">
                    {item.value}
                  </p>
                  <p className="text-sm font-semibold text-foreground mt-1">
                    {item.label}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {item.sub}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Band 2: Balanced 2-Card Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Left Card: Education & Credentials */}
            <div className="lg:col-span-7 p-5 sm:p-6 rounded-2xl bg-card/65 backdrop-blur-sm border border-border/80 hover:border-primary/35 transition-colors text-left flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-left">
                <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <GraduationCap size={17} className="text-primary shrink-0" />
                  <span>Education & Credentials</span>
                </div>
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                  FAST-NUCES
                </span>
              </div>

              <div className="flex items-start gap-3.5 text-left">
                <div className="p-3 rounded-xl bg-primary/10 text-primary border border-primary/20 shrink-0">
                  <GraduationCap size={22} />
                </div>
                <div className="space-y-1 text-left">
                  <p className="text-sm sm:text-base text-foreground font-semibold leading-snug">
                    B.S. in Computer Science (Deep Learning)
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    National University of Computer and Emerging Sciences
                  </p>
                  <p className="text-xs text-muted-foreground pt-0.5">
                    Faisalabad, Pakistan • Aug. 2023 – June 2027
                  </p>
                </div>
              </div>
            </div>

            {/* Right Card: Open to Collaborate */}
            <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-primary/12 via-card/75 to-card/65 backdrop-blur-sm border border-primary/25 text-left flex flex-col justify-between gap-5">
              <div className="space-y-1.5 text-left">
                <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                  <span>Open to Collaborate</span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Available for backend, full-stack, and systems engineering roles.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to="contact"
                  smooth={true}
                  duration={500}
                  className="block w-full sm:flex-1"
                >
                  <button
                    type="button"
                    onClick={() =>
                      trackEvent("cta_click", {
                        button_name: "get_in_touch",
                        section: "experience",
                      })
                    }
                    className="cosmic-button w-full text-sm px-5 py-2.5 text-center whitespace-nowrap"
                  >
                    Get in Touch
                  </button>
                </Link>

                <a
                  href="/Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("resume_open", { section: "experience" })
                  }
                  className="w-full sm:flex-1 px-5 py-2.5 rounded-full border border-primary/60 text-primary font-medium transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_12px_rgba(139,92,246,0.45)] active:scale-95 cursor-pointer flex items-center justify-center gap-2 text-sm whitespace-nowrap"
                >
                  <ExternalLink size={16} />
                  Open Resume
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
