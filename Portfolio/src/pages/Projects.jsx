import React, { useState } from "react";
import { getImageUrl } from "../lib/imageURL";
import { trackEvent } from "../lib/analytics";
import {
  Github,
  Eye,
  BookOpen,
  Sparkles,
  Database,
  Cpu,
  Terminal,
  Smartphone,
  ShieldCheck,
  ShieldAlert,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const INITIAL_VISIBLE = 3;
const PEEK_VISIBLE = 6;

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [showAll, setShowAll] = useState(false);

  const handleFilterChange = (filterId) => {
    trackEvent("project_filter", { category: filterId });
    setActiveFilter(filterId);
    setShowAll(false);
  };

  const handleProjectLinkClick = (project, linkType) => {
    trackEvent("project_link_click", {
      project_title: project.title,
      link_type: linkType,
      category: project.category,
    });
  };

  const projectsData = [
    {
      id: 1,
      title: "ShiftNews – Gen AI News Portal",
      description:
        "Generative-UI news platform whose layout and components adapt in real time to reader habits. Powered by Claude via OpenRouter API with strict Zod validation.",
      image: getImageUrl("shiftnews.png"),
      icon: Sparkles,
      tag: "Next.js • Claude API • Generative UI",
      gradient: "from-purple-950 via-slate-900 to-violet-950",
      iconColor: "text-purple-400",
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Zod",
        "Framer Motion",
        "Radix UI",
        "Claude API",
      ],
      category: "web",
      isApi: false,
      liveDemo: "https://shiftnews-gen-ai.vercel.app/",
      github:
        "https://github.com/MadG0blin359/FullStackForge/tree/main/ShiftNews%20-%20Gen%20AI%20News%20Portal",
      featured: true,
    },
    {
      id: 2,
      title: "Task Management API",
      description:
        "High-performance REST API with stateless Supabase JWT auth, O(1) Redis token revocation & cache-aside layer (cutting latency by ~94%), and PostgreSQL connection pooling for 5,000+ clients.",
      image: null,
      icon: Database,
      tag: "REST API • Redis Caching • PgBouncer",
      gradient: "from-emerald-950 via-slate-900 to-teal-950",
      iconColor: "text-emerald-400",
      technologies: [
        "Node.js",
        "Express",
        "PostgreSQL",
        "Redis",
        "Docker",
        "PgBouncer",
        "Swagger UI",
      ],
      category: "api",
      isApi: true,
      liveDemo: "https://api-lab-task-api-postgres.onrender.com/docs",
      github:
        "https://github.com/MadG0blin359/API-Lab/tree/main/task-api-postgres",
      featured: false,
    },
    {
      id: 3,
      title: "Project Management Dashboard",
      description:
        "Front-End design of an admin dashboard for team, task, budget, and risk management with reusable multi-theme components and Chart.js metrics.",
      image: getImageUrl("panel-flow.jpg"),
      technologies: [
        "React",
        "React Router",
        "Tailwind CSS",
        "Lucide Icons",
        "Chart.js",
      ],
      category: "web",
      isApi: false,
      liveDemo: "https://panelflow.vercel.app/",
      github:
        "https://github.com/MadG0blin359/FullStackForge/tree/main/Project%20Management%20Dashboard",
      featured: true,
    },
    {
      id: 7,
      title: "Comfety – AI Accessibility Assistant",
      description:
        "Zero-backend, bilingual (Urdu/English) mobile accessibility assistant for visually and speech-impaired users with gesture/shake/voice navigation, >=12 FPS on-device EfficientDet-Lite0 obstacle detection, Gemini 3.8 Flash camera OCR, and Groq Whisper speech-to-text with Nastaliq script conversion.",
      image: getImageUrl("Comfety.jpg"),
      imageContain: true,
      icon: Smartphone,
      badge: "MOBILE APP",
      tag: "React Native • TFLite • Gemini & Whisper",
      gradient: "from-indigo-950 via-slate-900 to-fuchsia-950",
      iconColor: "text-indigo-400",
      technologies: [
        "React Native",
        "Expo",
        "TypeScript",
        "TensorFlow Lite",
        "Gemini API",
        "Groq Whisper",
      ],
      category: "mobile",
      isApi: false,
      liveDemo: null,
      github: "https://github.com/MadG0blin359/Comfety-App",
      featured: true,
    },
    {
      id: 4,
      title: "Media Processing Pipeline",
      description:
        "Direct-to-storage upload pipeline via presigned Supabase URLs, with an asynchronous Sharp worker generating WebP variants off-thread and streaming real-time progress via Server-Sent Events.",
      image: null,
      icon: Cpu,
      tag: "Sharp Pipeline • SSE Streaming • Presigned URLs",
      gradient: "from-blue-950 via-slate-900 to-cyan-950",
      iconColor: "text-cyan-400",
      technologies: [
        "Node.js",
        "Express",
        "Sharp",
        "Supabase",
        "Server-Sent Events",
        "HMAC",
        "Render",
      ],
      category: "api",
      isApi: true,
      liveDemo: "https://api-lab-media-processing-api.onrender.com/docs",
      github:
        "https://github.com/MadG0blin359/API-Lab/tree/main/media-processing-api",
      featured: false,
    },
    {
      id: 5,
      title: "Lead-Capture API & Embeddable Widget",
      description:
        "Cross-origin embed-snippet engine injecting dynamic forms via a single-line script bundle, with strict Zod validation, per-IP rate limiting, honeypot spam protection, and 3-tier geolocation fallback.",
      image: null,
      icon: Terminal,
      tag: "Embed Script • Zod Validation • Geolocation",
      gradient: "from-amber-950 via-slate-900 to-orange-950",
      iconColor: "text-amber-400",
      technologies: [
        "TypeScript",
        "Node.js",
        "Redux",
        "Firebase",
        "Zod",
        "Render",
        "Swagger UI",
      ],
      category: "api",
      isApi: true,
      liveDemo: "https://api-lab-lead-capture-api.onrender.com/docs",
      github:
        "https://github.com/MadG0blin359/API-Lab/tree/main/lead-capture-api",
      featured: false,
    },
    {
      id: 6,
      title: "Streamer SaaS App",
      description:
        "A modern, responsive SaaS website built with React and Tailwind CSS, featuring smooth animations and cosmic visual aesthetics.",
      image: getImageUrl("streamer.jpg"),
      technologies: [
        "React",
        "Tailwind CSS",
        "JavaScript",
        "Framer Motion",
        "React Icons",
        "React Scroll",
        "Figma",
      ],
      category: "web",
      isApi: false,
      liveDemo: "https://streamer-saas.vercel.app/",
      github:
        "https://github.com/MadG0blin359/FullStackForge/tree/main/Streamer%20-%20SaaS%20App",
      featured: false,
    },
    {
      id: 8,
      title: "SafeBite – Food Safety Scanner",
      description:
        "Mobile application helping users identify poisonous heavy metals in processed food using a custom barcode scanner and a RAG agent querying a vector database via REST APIs, deployed on AWS (IAM, RDS, EC2, Nginx).",
      image: null,
      icon: ShieldCheck,
      badge: "MOBILE APP",
      tag: "React Native • RAG Agent • AWS",
      gradient: "from-cyan-950 via-slate-900 to-emerald-950",
      iconColor: "text-teal-400",
      technologies: [
        "React Native",
        "RAG Agent",
        "REST APIs",
        "AWS (IAM, RDS, EC2)",
        "Nginx",
      ],
      category: "mobile",
      isApi: false,
      liveDemo: null,
      github: "https://github.com/MadG0blin359/SafeBite-Backend",
      featured: false,
    },
    {
      id: 9,
      title: "OCI Home Lab & Automated Honeypot",
      description:
        "Self-hosted Linux applications accessible via Apache Guacamole on a custom domain behind a VPN server, paired with an automated Linux honeypot backed by Oracle Database (SQL/PL-SQL) that captures and flags attacking bot IPs and request details.",
      image: null,
      icon: ShieldAlert,
      badge: "CLOUD & SECURITY",
      tag: "OCI • Apache Guacamole • Oracle DB",
      gradient: "from-rose-950 via-slate-900 to-red-950",
      iconColor: "text-rose-400",
      technologies: [
        "OCI",
        "Linux",
        "Apache Guacamole",
        "Oracle Database",
        "SQL/PL-SQL",
        "VPN",
      ],
      category: "cloud",
      isApi: false,
      liveDemo: null,
      github: "https://github.com/MadG0blin359/OCI-HoneyPot",
      featured: false,
    },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projectsData
      : activeFilter === "featured"
        ? projectsData.filter((project) => project.featured)
        : projectsData.filter((project) => project.category === activeFilter);

  const hasMore = filteredProjects.length > INITIAL_VISIBLE;
  const isCollapsed = !showAll && hasMore;
  const visibleProjects = isCollapsed
    ? filteredProjects.slice(0, PEEK_VISIBLE)
    : filteredProjects;
  const remainingCount = filteredProjects.length - INITIAL_VISIBLE;

  return (
    <section id="projects" className="py-24 px-4 relative min-h-dvh z-10">
      <div className="container mx-auto max-w-7xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          <span className="text-primary">Selected</span> Work
        </h2>
        <p className="text-muted-foreground text-center mb-8 max-w-2xl mx-auto">
          Explore full-stack web applications, scalable REST APIs, mobile apps,
          and cloud/security infrastructure
        </p>

        {/* Category Filter Tabs */}
        <div className="flex justify-center items-center gap-2 sm:gap-3 mb-12 flex-wrap">
          {[
            { id: "all", label: "All Projects" },
            { id: "featured", label: "Featured" },
            { id: "web", label: "Web Applications" },
            { id: "api", label: "Backend & APIs" },
            { id: "mobile", label: "Mobile Apps" },
            { id: "cloud", label: "Cloud & Security" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleFilterChange(tab.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
                activeFilter === tab.id
                  ? "bg-primary text-primary-foreground shadow-[0_0_15px_rgba(139,92,246,0.5)] scale-105"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div
          className={`relative ${isCollapsed ? "max-h-[710px] overflow-hidden" : ""}`}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProjects.map((project, index) => {
              const isPeekCard = isCollapsed && index >= INITIAL_VISIBLE;

              return (
                <div
                  key={project.id}
                  aria-hidden={isPeekCard ? "true" : undefined}
                  style={
                    showAll && index >= INITIAL_VISIBLE
                      ? {
                          animationDelay: `${(index - INITIAL_VISIBLE) * 75}ms`,
                          animationFillMode: "both",
                        }
                      : undefined
                  }
                  className={`group relative rounded-2xl overflow-hidden bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(139,92,246,0.12)] flex flex-col ${
                    showAll && index >= INITIAL_VISIBLE ? "animate-fade-in" : ""
                  } ${isPeekCard ? "pointer-events-none select-none" : ""}`}
                >
                  {/* Project Image or Visual Header */}
                  <div className="relative h-52 overflow-hidden bg-card/60 flex flex-col justify-between">
                    {project.image ? (
                      project.imageContain ? (
                        <div
                          className={`relative w-full h-full bg-gradient-to-br ${
                            project.gradient ||
                            "from-indigo-950 via-slate-900 to-fuchsia-950"
                          } flex items-center justify-center overflow-hidden`}
                        >
                          <img
                            src={project.image}
                            alt=""
                            aria-hidden="true"
                            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-xl scale-125 pointer-events-none"
                          />
                          <img
                            src={project.image}
                            alt={project.title}
                            className="relative z-10 h-full w-auto max-w-full mx-auto object-contain py-2.5 rounded-xl drop-shadow-[0_8px_24px_rgba(0,0,0,0.6)] transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-card/50 via-transparent to-transparent pointer-events-none" />
                        </div>
                      ) : (
                        <>
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          {/* Overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60" />
                        </>
                      )
                    ) : (
                      <div
                        className={`w-full h-full bg-gradient-to-br ${project.gradient} p-5 flex flex-col justify-between relative overflow-hidden`}
                      >
                        {/* Subtle grid pattern */}
                        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />

                        {/* Window Header */}
                        <div className="flex items-center justify-between z-10">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
                            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block" />
                            <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 inline-block" />
                          </div>
                          <span className="text-[11px] font-mono text-muted-foreground/80 tracking-wider">
                            {project.badge ??
                              (project.isApi ? "API SERVICE" : "WEB APP")}
                          </span>
                        </div>

                        {/* Center Icon & Tag */}
                        <div className="flex flex-col items-center justify-center my-auto z-10">
                          <div
                            className={`p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md ${project.iconColor} shadow-inner group-hover:scale-110 transition-transform duration-300`}
                          >
                            {project.icon && <project.icon size={32} />}
                          </div>
                          {project.tag && (
                            <span className="mt-3 text-xs font-mono text-white/70 px-2.5 py-1 rounded bg-black/30 border border-white/10">
                              {project.tag}
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Featured Badge */}
                    {project.featured && (
                      <div className="absolute top-3 left-3 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold shadow-lg z-20">
                        Featured
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-2 py-0.5 bg-primary/10 text-primary/80 rounded text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 mt-auto pt-2">
                      {project.liveDemo ? (
                        <>
                          <a
                            href={project.liveDemo}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={isPeekCard ? -1 : undefined}
                            onClick={() =>
                              handleProjectLinkClick(
                                project,
                                project.isApi ? "api_docs" : "live_demo"
                              )
                            }
                            className="flex-1 py-2 px-4 rounded-lg bg-primary text-white text-sm font-medium text-center flex items-center justify-center gap-2 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] active:scale-95"
                          >
                            {project.isApi ? (
                              <>
                                <BookOpen size={16} />
                                API Docs
                              </>
                            ) : (
                              <>
                                <Eye size={16} />
                                Live Demo
                              </>
                            )}
                          </a>
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={isPeekCard ? -1 : undefined}
                            onClick={() =>
                              handleProjectLinkClick(project, "github")
                            }
                            className="py-2 px-4 rounded-lg bg-gray-800 text-white transition-all duration-300 hover:scale-105 hover:bg-gray-700 hover:shadow-lg active:scale-95 flex items-center justify-center"
                            aria-label={`GitHub repository for ${project.title}`}
                          >
                            <Github size={16} />
                          </a>
                        </>
                      ) : (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={isPeekCard ? -1 : undefined}
                          onClick={() =>
                            handleProjectLinkClick(project, "github")
                          }
                          className="flex-1 py-2 px-4 rounded-lg bg-gray-800 text-white text-sm font-medium text-center flex items-center justify-center gap-2 border border-white/10 transition-all duration-300 hover:scale-105 hover:bg-gray-700 hover:shadow-lg active:scale-95"
                          aria-label={`GitHub repository for ${project.title}`}
                        >
                          <Github size={16} />
                          View on GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Blur & Fade Overlay */}
          {isCollapsed && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-64 z-20"
            >
              <div
                className="absolute inset-0 backdrop-blur-[4px]"
                style={{
                  maskImage:
                    "linear-gradient(to bottom, transparent 0%, black 45%, black 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, transparent 0%, black 45%, black 100%)",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/70 to-background" />
            </div>
          )}
        </div>

        {/* See More / Show Less Toggle */}
        {hasMore && (
          <div
            className={`${
              isCollapsed ? "relative z-30 -mt-10" : "mt-12"
            } flex items-center justify-center gap-4`}
          >
            <div className="hidden sm:block h-px flex-1 max-w-[140px] bg-gradient-to-r from-transparent via-primary/40 to-primary/20" />
            <div className="relative group">
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-full bg-primary/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              />
              <button
                type="button"
                onClick={() => {
                  trackEvent("projects_toggle", {
                    action: showAll ? "collapse" : "expand",
                    filter: activeFilter,
                  });
                  setShowAll((prev) => !prev);
                }}
                aria-expanded={showAll}
                className="relative inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-card/80 backdrop-blur-md border border-primary/40 hover:border-primary text-sm font-medium text-foreground transition-all duration-300 hover:shadow-[0_0_25px_rgba(139,92,246,0.35)] hover:scale-[1.02] active:scale-95 cursor-pointer"
              >
                <span>{showAll ? "Show Less" : "See More Projects"}</span>
                {!showAll && (
                  <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/30">
                    +{remainingCount}
                  </span>
                )}
                {showAll ? (
                  <ChevronUp
                    size={16}
                    className="text-primary transition-transform duration-300 group-hover:-translate-y-0.5"
                  />
                ) : (
                  <ChevronDown
                    size={16}
                    className="text-primary transition-transform duration-300 group-hover:translate-y-0.5"
                  />
                )}
              </button>
            </div>
            <div className="hidden sm:block h-px flex-1 max-w-[140px] bg-gradient-to-l from-transparent via-primary/40 to-primary/20" />
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
