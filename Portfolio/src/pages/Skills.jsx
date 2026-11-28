import React, { useEffect, useState } from "react";
import {
  Brain,
  ChevronDown,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Layers,
  Layout,
  Server,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const coreLanguages = [
  { name: "JavaScript", tag: "ES2024+" },
  { name: "TypeScript", tag: "Strict" },
  { name: "SQL", tag: "PL/SQL & PG" },
  { name: "HTML/CSS", tag: "Semantic" },
];

const skillBranches = [
  {
    id: "backend",
    title: "Backend & APIs",
    subtitle: "Auth, Validation & Streams",
    icon: Server,
    accent: "from-violet-500/20 to-indigo-500/10",
    languages: ["JavaScript", "TypeScript"],
    skills: [
      "Node.js",
      "Express",
      "REST APIs",
      "JWT / Cookie Auth",
      "CSRF Protection",
      "Zod",
      "Server-Sent Events",
      "Swagger / OpenAPI",
    ],
  },
  {
    id: "databases",
    title: "Databases & Caching",
    subtitle: "Relational, NoSQL & Pooling",
    icon: Database,
    accent: "from-purple-500/20 to-fuchsia-500/10",
    languages: ["SQL"],
    skills: [
      "PostgreSQL",
      "PgBouncer",
      "Redis",
      "Supabase",
      "Oracle DB (SQL/PL-SQL)",
      "MySQL",
      "MongoDB",
      "Firebase",
    ],
  },
  {
    id: "frontend",
    title: "Frontend & Mobile",
    subtitle: "Web, Native & Motion UI",
    icon: Layout,
    accent: "from-indigo-500/20 to-sky-500/10",
    languages: ["JavaScript", "TypeScript", "HTML/CSS"],
    skills: [
      "React",
      "Next.js",
      "React Native",
      "Expo",
      "Redux",
      "React Router",
      "Tailwind CSS",
      "Framer Motion",
      "Figma",
    ],
  },
  {
    id: "cloud",
    title: "Infrastructure",
    subtitle: "Containers, Hosting & Edge",
    icon: Cloud,
    accent: "from-violet-500/20 to-cyan-500/10",
    languages: [],
    skills: [
      "Docker (multi-stage)",
      "AWS (IAM, RDS, EC2)",
      "Oracle Cloud (OCI)",
      "Nginx",
      "Render",
      "Vercel",
      "Apache Guacamole",
    ],
  },
  {
    id: "ai",
    title: "AI & Edge ML",
    subtitle: "LLMs, RAG & On-Device ML",
    icon: Brain,
    accent: "from-fuchsia-500/20 to-violet-500/10",
    languages: ["JavaScript", "TypeScript"],
    skills: [
      "Claude API",
      "Gemini API",
      "RAG & Vector DBs",
      "TensorFlow Lite",
      "Groq Whisper",
    ],
  },
  {
    id: "engineering",
    title: "Testing",
    subtitle: "CI/CD, QA & System Design",
    icon: ShieldCheck,
    accent: "from-emerald-500/15 to-violet-500/10",
    languages: ["JavaScript", "TypeScript", "SQL"],
    skills: [
      "Git",
      "GitHub Actions",
      "Postman",
      "Jest",
      "Cypress",
      "TDD",
      "System & DB Design",
      "Agile / Scrum",
    ],
  },
];

const totalLeaves = skillBranches.reduce(
  (sum, branch) => sum + branch.skills.length,
  0,
);

const getColumnCount = () => {
  if (typeof window === "undefined") return 3;
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 768) return 2;
  return 1;
};

const Skills = () => {
  const [hoveredBranch, setHoveredBranch] = useState(null);
  const [focusedBranch, setFocusedBranch] = useState(null);
  const [activeLanguage, setActiveLanguage] = useState(null);
  const [collapsedBranches, setCollapsedBranches] = useState({});
  const [cols, setCols] = useState(getColumnCount);

  useEffect(() => {
    const handleResize = () => setCols(getColumnCount());
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!focusedBranch && !activeLanguage) return;

    const handlePointerDown = (event) => {
      if (
        event.target instanceof Element &&
        event.target.closest("[data-stack-interactive]")
      ) {
        return;
      }
      setFocusedBranch(null);
      setActiveLanguage(null);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [focusedBranch, activeLanguage]);

  const activeBranchId = focusedBranch ?? hoveredBranch;
  const allCollapsed = skillBranches.every((branch) =>
    Boolean(collapsedBranches[branch.id]),
  );

  const isBranchHighlighted = (branch) => {
    if (activeBranchId) return activeBranchId === branch.id;
    if (activeLanguage) return branch.languages.includes(activeLanguage);
    return false;
  };

  const isBranchDimmed = (branch) => {
    if (activeBranchId) return activeBranchId !== branch.id;
    if (activeLanguage) return !branch.languages.includes(activeLanguage);
    return false;
  };

  const handleToggleCollapse = (branchIndex, event) => {
    event.stopPropagation();
    const targetBranch = skillBranches[branchIndex];
    if (!targetBranch) return;

    const rowStart = Math.floor(branchIndex / cols) * cols;
    const rowEnd = rowStart + cols;
    const levelBranches = skillBranches.slice(rowStart, rowEnd);

    setCollapsedBranches((prev) => {
      const isCurrentlyCollapsed = Boolean(prev[targetBranch.id]);
      const nextCollapsed = !isCurrentlyCollapsed;
      const next = { ...prev };
      levelBranches.forEach((branch) => {
        next[branch.id] = nextCollapsed;
      });
      return next;
    });
  };

  const handleToggleAll = () => {
    if (allCollapsed) {
      setCollapsedBranches({});
    } else {
      const next = {};
      skillBranches.forEach((branch) => {
        next[branch.id] = true;
      });
      setCollapsedBranches(next);
    }
  };

  const handleBranchFocus = (branchId) => {
    setActiveLanguage(null);
    setFocusedBranch((prev) => (prev === branchId ? null : branchId));
  };

  const handleLanguageSelect = (languageName) => {
    setFocusedBranch(null);
    setActiveLanguage((prev) => (prev === languageName ? null : languageName));
  };

  return (
    <section id="skills" className="py-24 px-4 relative min-h-dvh z-10">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            My <span className="text-primary">Stack</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
            A structured architecture tree of the languages, frameworks,
            databases, and cloud systems I build with.
          </p>
        </div>

        {/* Root Node: Core Languages */}
        <div className="relative flex flex-col items-center">
          <div className="relative z-10 w-full max-w-2xl rounded-2xl bg-card/85 backdrop-blur-md border border-primary/40 p-5 md:p-6 text-left shadow-[0_0_40px_rgba(139,92,246,0.16)] transition-all duration-300">
            {/* Ambient radial glow */}
            <div className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-56 h-24 rounded-full bg-primary/15 blur-2xl" />

            <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-border/80">
              <div className="flex items-center gap-3.5">
                <div className="p-2.5 rounded-xl bg-primary/15 border border-primary/35 text-primary shadow-[0_0_16px_rgba(139,92,246,0.25)]">
                  <GitBranch className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-primary">
                      Root Node
                    </span>
                    <span className="text-border">•</span>
                    <span className="text-[11px] font-mono text-muted-foreground">
                      Core Languages
                    </span>
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-foreground">
                    Engineering Stack
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-center">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/25">
                  <Layers className="h-3.5 w-3.5" />6 Branches · {totalLeaves}{" "}
                  Leaves
                </span>
                <button
                  type="button"
                  onClick={handleToggleAll}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-background/70 border border-border hover:border-primary/50 hover:text-primary text-muted-foreground transition-colors cursor-pointer"
                >
                  {allCollapsed ? "Expand All" : "Collapse All"}
                </button>
              </div>
            </div>

            {/* Core Language Root Chips */}
            <div className="relative pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground shrink-0">
                <Code2 className="h-4 w-4 text-primary" />
                <span>Core Languages:</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {coreLanguages.map((lang) => {
                  const isSelected = activeLanguage === lang.name;
                  return (
                    <button
                      key={lang.name}
                      type="button"
                      data-stack-interactive="true"
                      aria-pressed={isSelected}
                      onClick={() => handleLanguageSelect(lang.name)}
                      className={`group/lang inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs md:text-sm font-medium border transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? "bg-primary/20 border-primary text-primary shadow-[0_0_16px_rgba(139,92,246,0.35)] scale-[1.03]"
                          : "bg-background/70 border-border/90 text-foreground hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full transition-colors ${
                          isSelected
                            ? "bg-primary shadow-[0_0_8px_rgba(139,92,246,0.9)]"
                            : "bg-primary/60 group-hover/lang:bg-primary"
                        }`}
                      />
                      <span>{lang.name}</span>
                      <span className="text-[10px] font-mono text-muted-foreground hidden sm:inline">
                        {lang.tag}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {(focusedBranch || activeLanguage) && (
              <div className="mt-3 pt-2.5 border-t border-border/50 flex items-center justify-between gap-2 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-primary shrink-0" />
                  {focusedBranch
                    ? `Focused branch: ${
                        skillBranches.find((b) => b.id === focusedBranch)?.title
                      }`
                    : `Highlighting ${activeLanguage} ecosystem branches`}
                </span>
                <span className="text-[11px] text-muted-foreground/80">
                  Click outside to reset
                </span>
              </div>
            )}
          </div>

          {/* Primary Trunk Stem dropping from Root Node */}
          {/* Mobile (< md): transitions centered root stem into left-aligned indented vertical trunk */}
          <div className="md:hidden relative w-full h-10">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 h-5 w-0.5 bg-gradient-to-b from-primary to-primary/40" />
            <div className="absolute left-3 right-1/2 top-5 h-0.5 bg-primary/40" />
            <div className="absolute left-3 top-5 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_10px_rgba(139,92,246,0.8)]" />
            <div className="absolute left-3 top-5 bottom-0 w-0.5 bg-primary/30" />
          </div>

          {/* Tablet (md) & Desktop (lg+): straight vertical stem into center trunk hub */}
          <div className="hidden md:flex flex-col items-center relative h-8">
            <div className="absolute top-0 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_12px_rgba(139,92,246,0.9)] z-20" />
            <div className="w-0.5 h-8 bg-gradient-to-b from-primary via-primary/60 to-primary/35" />
            <div className="absolute bottom-0 translate-y-1/2 w-3 h-3 rounded-full bg-primary ring-4 ring-primary/20 shadow-[0_0_14px_rgba(139,92,246,0.8)] z-10" />
          </div>
        </div>

        {/* Canopy: 6 Domain Branches */}
        <div className="relative max-md:pl-8 md:mt-0 lg:mt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 lg:gap-x-6 gap-y-8 lg:gap-y-12 items-stretch">
            {skillBranches.map((branch, index) => {
              const Icon = branch.icon;
              const isCollapsed = Boolean(collapsedBranches[branch.id]);
              const highlighted = isBranchHighlighted(branch);
              const dimmed = isBranchDimmed(branch);
              const isLastMobile = index === skillBranches.length - 1;
              const isLeftTablet = index % 2 === 0;
              const isLastTabletRow = index >= 4;
              const colIndexLg = index % 3;
              const isSecondRowLg = index >= 3;

              return (
                <div
                  key={branch.id}
                  className="relative flex flex-col"
                  onMouseEnter={() => setHoveredBranch(branch.id)}
                  onMouseLeave={() => setHoveredBranch(null)}
                >
                  {/* MOBILE (< md) LEFT INDENTED TRUNK + HORIZONTAL TWIG */}
                  <div
                    className={`md:hidden pointer-events-none absolute -left-5 top-0 w-0.5 ${
                      isLastMobile ? "h-7" : "-bottom-8"
                    } bg-primary/30`}
                  />
                  <div
                    className={`md:hidden pointer-events-none absolute -left-5 top-7 w-5 h-px transition-colors duration-300 ${
                      highlighted ? "bg-primary" : "bg-primary/35"
                    }`}
                  />
                  <div
                    className={`md:hidden pointer-events-none absolute -left-5 top-7 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      highlighted
                        ? "bg-primary scale-125 shadow-[0_0_12px_rgba(139,92,246,0.95)]"
                        : "bg-primary/80 shadow-[0_0_8px_rgba(139,92,246,0.5)]"
                    }`}
                  />

                  {/* TABLET (md only) CENTER SPINE + LEFT/RIGHT TWIGS */}
                  {isLeftTablet && (
                    <div
                      className={`hidden md:block lg:hidden pointer-events-none absolute right-[-1rem] translate-x-1/2 top-0 w-0.5 bg-primary/30 ${
                        isLastTabletRow ? "h-7" : "-bottom-8"
                      }`}
                    />
                  )}
                  <div
                    className={`hidden md:block lg:hidden pointer-events-none absolute top-7 h-px w-4 transition-colors duration-300 ${
                      isLeftTablet ? "right-[-1rem]" : "left-[-1rem]"
                    } ${highlighted ? "bg-primary" : "bg-primary/35"}`}
                  />
                  <div
                    className={`hidden md:block lg:hidden pointer-events-none absolute top-7 -translate-y-1/2 w-2.5 h-2.5 rounded-full transition-all duration-300 z-10 ${
                      isLeftTablet
                        ? "right-[-1rem] translate-x-1/2"
                        : "left-[-1rem] -translate-x-1/2"
                    } ${
                      highlighted
                        ? "bg-primary scale-125 shadow-[0_0_12px_rgba(139,92,246,0.95)]"
                        : "bg-primary/80 shadow-[0_0_8px_rgba(139,92,246,0.5)]"
                    }`}
                  />

                  {/* DESKTOP (lg+) HORIZONTAL DISTRIBUTION RAILS & VERTICAL STEMS */}
                  {/* Row 1 & Row 2 horizontal rail segments aligned to grid gaps (gap-x-6 = 1.5rem) */}
                  {colIndexLg === 0 && (
                    <div
                      className={`hidden lg:block pointer-events-none absolute -top-8 left-1/2 right-[-1.5rem] h-0.5 transition-colors duration-300 ${
                        highlighted ? "bg-primary/80" : "bg-primary/30"
                      }`}
                    />
                  )}
                  {colIndexLg === 1 && (
                    <div
                      className={`hidden lg:block pointer-events-none absolute -top-8 left-0 right-[-1.5rem] h-0.5 transition-colors duration-300 ${
                        highlighted ? "bg-primary/80" : "bg-primary/30"
                      }`}
                    />
                  )}
                  {colIndexLg === 2 && (
                    <div
                      className={`hidden lg:block pointer-events-none absolute -top-8 left-0 w-1/2 h-0.5 transition-colors duration-300 ${
                        highlighted ? "bg-primary/80" : "bg-primary/30"
                      }`}
                    />
                  )}

                  {/* Row 1 center column bottom exit dot & 16px stem down to Row 2's -top-8 (32px) rail */}
                  {index === 1 && (
                    <>
                      <div
                        className={`hidden lg:block pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 rounded-full transition-colors duration-300 z-20 ${
                          highlighted ? "bg-primary" : "bg-primary/60"
                        }`}
                      />
                      <div className="hidden lg:block pointer-events-none absolute -bottom-4 left-1/2 -translate-x-1/2 h-4 w-0.5 bg-primary/30" />
                    </>
                  )}
                  {/* Row 2 center column hub dot where Row 1's -bottom-4 stem meets Row 2's -top-8 rail */}
                  {index === 4 && (
                    <div className="hidden lg:block pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-primary ring-4 ring-primary/15 shadow-[0_0_12px_rgba(139,92,246,0.75)] z-10" />
                  )}

                  {/* Vertical stem dropping from distribution rail into each Branch Card */}
                  <div
                    className={`hidden lg:block pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 h-8 w-0.5 transition-colors duration-300 ${
                      highlighted ? "bg-primary" : "bg-primary/35"
                    }`}
                  />
                  {/* Junction dot where vertical stem meets horizontal rail */}
                  {(!isSecondRowLg || colIndexLg !== 1) && (
                    <div
                      className={`hidden lg:block pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full transition-all duration-300 z-10 ${
                        highlighted
                          ? "bg-primary scale-125 shadow-[0_0_12px_rgba(139,92,246,0.95)]"
                          : "bg-primary/85 shadow-[0_0_8px_rgba(139,92,246,0.5)]"
                      }`}
                    />
                  )}
                  {/* Entry node dot at top edge of each Branch Card */}
                  <div
                    className={`hidden lg:block pointer-events-none absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full transition-colors duration-300 z-20 ${
                      highlighted ? "bg-primary" : "bg-primary/60"
                    }`}
                  />

                  {/* BRANCH CARD */}
                  <article
                    data-stack-interactive="true"
                    onClick={() => handleBranchFocus(branch.id)}
                    className={`relative z-10 flex-1 flex flex-col rounded-2xl bg-card/85 backdrop-blur-md border p-5 text-left transition-all duration-300 cursor-pointer ${
                      highlighted
                        ? "border-primary/70 shadow-[0_0_30px_rgba(139,92,246,0.22)] -translate-y-0.5"
                        : "border-border/80 hover:border-primary/45"
                    } ${dimmed ? "opacity-55" : "opacity-100"}`}
                  >
                    {/* Subtle gradient header wash */}
                    <div
                      className={`pointer-events-none absolute inset-x-0 top-0 h-20 rounded-t-2xl bg-gradient-to-b ${branch.accent} opacity-60`}
                    />

                    {/* Branch Header */}
                    <div className="relative flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div
                          className={`p-2.5 rounded-xl border transition-colors duration-300 shrink-0 ${
                            highlighted
                              ? "bg-primary/20 border-primary/50 text-primary"
                              : "bg-primary/10 border-primary/25 text-primary"
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="text-base md:text-lg font-bold text-foreground leading-snug">
                            {branch.title}
                          </h3>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {branch.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="px-2 py-0.5 rounded-full text-[11px] font-mono font-medium bg-background/70 border border-border text-muted-foreground">
                          {branch.skills.length}
                        </span>
                        <button
                          type="button"
                          aria-expanded={!isCollapsed}
                          aria-label={`${
                            isCollapsed ? "Expand" : "Collapse"
                          } ${branch.title} branch`}
                          onClick={(e) => handleToggleCollapse(index, e)}
                          className="p-1.5 rounded-lg hover:bg-primary/15 text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-300 ${
                              isCollapsed ? "-rotate-90" : "rotate-0"
                            }`}
                          />
                        </button>
                      </div>
                    </div>

                    {/* Collapsible Tree Leaves */}
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        isCollapsed
                          ? "grid-rows-[0fr] opacity-0 pointer-events-none"
                          : "grid-rows-[1fr] opacity-100"
                      }`}
                    >
                      <div className="overflow-hidden min-h-0">
                        <div className="mt-4 pt-4 border-t border-border/60">
                          <ul
                            className={`relative ml-5 pl-4 pt-1 pb-1 border-l transition-colors duration-300 space-y-2 ${
                              highlighted
                                ? "border-primary/55"
                                : "border-primary/25"
                            }`}
                          >
                            {branch.skills.map((skill) => (
                              <li
                                key={skill}
                                className="group/leaf relative flex items-center"
                              >
                                {/* Horizontal twig connector from vertical sub-branch */}
                                <span
                                  className={`absolute -left-4 top-1/2 -translate-y-1/2 w-3 h-px transition-colors duration-200 ${
                                    highlighted
                                      ? "bg-primary/60"
                                      : "bg-primary/30 group-hover/leaf:bg-primary/70"
                                  }`}
                                />
                                {/* Twig joint dot */}
                                <span
                                  className={`absolute -left-[5px] top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                                    highlighted
                                      ? "bg-primary/90"
                                      : "bg-primary/50 group-hover/leaf:bg-primary group-hover/leaf:scale-125"
                                  }`}
                                />
                                {/* Leaf Pill / Node */}
                                <span
                                  className={`w-full px-3 py-1.5 rounded-lg text-xs md:text-sm font-medium border transition-all duration-200 ${
                                    highlighted
                                      ? "bg-primary/10 border-primary/30 text-foreground hover:border-primary/60 hover:bg-primary/15"
                                      : "bg-background/60 border-border/70 text-foreground/90 group-hover/leaf:border-primary/50 group-hover/leaf:bg-primary/10 group-hover/leaf:text-primary"
                                  }`}
                                >
                                  {skill}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Note */}
        <div className="mt-16 text-center">
          <p className="text-xs md:text-sm text-muted-foreground">
            Click a core language or branch node to isolate its stack path,
            click anywhere outside to reset focus, or collapse a branch to
            toggle its level.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
