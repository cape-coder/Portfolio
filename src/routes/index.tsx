import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import { useTheme } from "@/lib/theme";
import {
  featuredWork,
  archive,
  aiVideos,
  contentLibrary,
  brands,
  HERO_IMAGE,
} from "@/lib/work-data";
import type { Brand, Project } from "@/lib/work-data";

// Custom hook for scroll reveal animations
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    const elements = document.querySelectorAll(".reveal-init");
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Harsh Mishra: Content Marketing & Strategy Portfolio" },
      { name: "description", content: "Building systems that earn attention. A curated portfolio of work, archives, AI films and brand systems by marketing strategist Harsh Mishra." },
      { property: "og:title", content: "Harsh Mishra: Portfolio" },
      { property: "og:description", content: "Building systems that earn attention." },
    ],
  }),
  component: Index,
});

function Index() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  useScrollReveal();

  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-foreground selection:text-background paper-texture">
      <Masthead />
      <Hero />
      <About />
      <SelectedWork onSelectProject={setSelectedProject} />
      <Archive onSelectProject={setSelectedProject} />
      <AIVideos />
      <ContentLibrary />
      <BrandUniverse />
      <Systems />
      <Contact />
      <Colophon />

      <CaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Shared bits & Modal                                                 */
/* ------------------------------------------------------------------ */

function CaseStudyModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
        document.body.style.overflow = "hidden"; // Prevent background scroll
      }
    } else {
      if (dialog.open) {
        dialog.close();
        document.body.style.overflow = "";
      }
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [project]);

  if (!project) return null;

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  const details = project.details || {
    challenge: "Details coming soon. This brand system involved strategic planning, asset creation, and content distribution designed to compound authority.",
    strategy: "Developed custom positioning and narrative frameworks aligned with the brand's unique market advantages.",
    outcome: "Successfully launched the brand system to drive measurable audience engagement and client growth.",
    stats: [
      { value: "2026", label: "Project Year" },
      { value: "100%", label: "Custom Built" }
    ]
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      className="m-auto w-full max-w-4xl rounded-2xl bg-card border border-[var(--rule)] shadow-2xl overflow-hidden focus:outline-none p-0"
    >
      <div className="relative flex flex-col md:flex-row h-full max-h-[90vh] md:max-h-[80vh]">
        {/* Cover Image Left */}
        {project.cover && (
          <div className="relative w-full md:w-5/12 h-56 md:h-auto overflow-hidden bg-muted">
            <img
              src={project.cover}
              alt={project.title}
              className="h-full w-full object-cover transition-transform duration-1000 hover:scale-105"
            />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.7) 100%)`
              }}
            />
            <div className="absolute left-6 bottom-6 text-white">
              <span className="font-label rounded-full bg-white/20 px-3 py-1 text-[9px] backdrop-blur-md text-white border border-white/10">
                {project.number}
              </span>
              <h4 className="mt-2 font-serif text-3xl leading-none text-white">{project.title}</h4>
            </div>
          </div>
        )}

        {/* Content Right */}
        <div className="flex-1 flex flex-col p-8 md:p-10 overflow-y-auto">
          {/* Header */}
          <div className="flex items-start justify-between border-b border-[var(--rule)] pb-4">
            <div>
              <span className="font-label text-[9px] tracking-widest" style={{ color: project.accent }}>
                {project.category}
              </span>
              <h3 className="font-serif text-4xl mt-1 tracking-tight">{project.title}</h3>
            </div>
            <button
              onClick={onClose}
              className="rounded-full border border-[var(--rule)] w-8 h-8 flex items-center justify-center hover:bg-foreground hover:text-background transition-colors leading-none font-sans text-xs"
              aria-label="Close modal"
            >
              ✕
            </button>
          </div>

          {/* Details body */}
          <div className="mt-6 space-y-6 text-foreground/80">
            <div>
              <h5 className="font-label text-[9px] text-foreground/40 mb-1.5 tracking-wider">The Challenge</h5>
              <p className="font-sans text-[13px] md:text-[14px] leading-relaxed">{details.challenge}</p>
            </div>
            <div>
              <h5 className="font-label text-[9px] text-foreground/40 mb-1.5 tracking-wider">The Strategy</h5>
              <p className="font-sans text-[13px] md:text-[14px] leading-relaxed">{details.strategy}</p>
            </div>
            <div>
              <h5 className="font-label text-[9px] text-foreground/40 mb-1.5 tracking-wider">The Outcome</h5>
              <p className="font-sans text-[13px] md:text-[14px] leading-relaxed">{details.outcome}</p>
            </div>
          </div>

          {/* Key Stats */}
          {details.stats && details.stats.length > 0 && (
            <div className="mt-8 border-t border-[var(--rule)] pt-6 grid grid-cols-3 gap-4">
              {details.stats.map((st, i) => (
                <div key={i} className="text-left">
                  <div className="font-serif text-2xl md:text-3xl font-semibold leading-none" style={{ color: project.accent }}>
                    {st.value}
                  </div>
                  <div className="font-label text-[9px] text-foreground/50 mt-2 tracking-wider leading-tight">{st.label}</div>
                </div>
              ))}
            </div>
          )}

          {/* Action Footer */}
          <div className="mt-8 pt-6 border-t border-[var(--rule)] flex flex-wrap gap-4 items-center justify-between">
            <span className="text-[9px] text-foreground/40 font-label">
              ©{project.year || "2026"} Harsh Mishra
            </span>
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-full px-5 py-2.5 text-[10px] font-label text-white hover:opacity-90 transition-opacity flex items-center gap-1.5"
              style={{ background: project.accent }}
            >
              Open Original Deck <span>↗</span>
            </a>
          </div>
        </div>
      </div>
    </dialog>
  );
}

function SectionLabel({ index, title, accent }: { index: string; title: string; accent?: string }) {
  return (
    <div className="flex items-center gap-4 font-label text-foreground/70">
      <span
        className="inline-block h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: accent ?? "currentColor" }}
      />
      <span>Chapter {index}</span>
      <span className="h-px flex-1 bg-[var(--rule)]" />
      <span>{title}</span>
    </div>
  );
}

function Masthead() {
  const { theme, toggle } = useTheme();
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-background/70 border-b border-[var(--rule)]">
      <div className="mx-auto flex max-w-[1500px] items-center justify-between px-6 py-4 md:px-10">
        <div className="flex items-baseline gap-3">
          <span className="font-serif text-2xl italic leading-none">Harsh.</span>
        </div>
        <nav className="hidden gap-7 font-label text-foreground/70 md:flex">
          <a href="#work" className="hover:text-foreground">Work</a>
          <a href="#archive" className="hover:text-foreground">Archive</a>
          <a href="#films" className="hover:text-foreground">Films</a>
          <a href="#library" className="hover:text-foreground">Library</a>
          <a href="#systems" className="hover:text-foreground">Systems</a>
          <a href="#contact" className="hover:text-foreground">Contact</a>
        </nav>
        <button
          onClick={toggle}
          className="font-label rounded-full border border-[var(--rule)] px-3 py-1.5 hover:bg-foreground hover:text-background transition-colors"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? "☼ Light" : "☾ Dark"}
        </button>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* 1. HERO                                                             */
/* ------------------------------------------------------------------ */

function Hero() {
  return HeroImpl();
}

function HeroImpl() {
  return (
    <section className="relative border-b border-[var(--rule)]">
      <div className="mx-auto grid max-w-[1500px] gap-10 px-6 pt-12 pb-20 md:grid-cols-12 md:gap-6 md:px-10 md:pt-20 md:pb-32">
        <div className="md:col-span-7 flex flex-col justify-between">

          <div className="mt-10 md:mt-0">
            <h1 className="font-serif leading-[0.86] tracking-[-0.02em] text-[18vw] md:text-[11.5rem]">
              HARSH
              <br />
              <span className="italic" style={{ color: "var(--accent-orange)" }}>Mishra</span>
            </h1>

            <div className="mt-10 grid gap-2 font-serif text-2xl md:text-3xl leading-snug max-w-xl">
              <p>Marketing Strategist.</p>
              <p className="italic text-foreground/70">Content Systems Designer.</p>
              <p>AI Storytelling Specialist.</p>
            </div>

            <p className="mt-10 max-w-md text-lg text-foreground/70">
              Building systems that earn attention, for the brands people remember,
              and the founders they follow.
            </p>

            <div className="mt-10 flex flex-wrap gap-3 font-label">
              <a href="#work" className="rounded-full bg-foreground px-5 py-3 text-background hover:opacity-90">
                Begin reading →
              </a>
              <a href="#contact" className="rounded-full border border-[var(--rule)] px-5 py-3 hover:bg-foreground hover:text-background">
                Commission a project
              </a>
            </div>
          </div>
        </div>

        <div className="md:col-span-5 relative">
          <div className="sticky top-28 aspect-[4/5] w-full overflow-hidden rounded-sm bg-card">
            <img
              src={HERO_IMAGE}
              alt="Harsh Mishra"
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
              loading="eager"
            />
            <div className="absolute left-3 top-3 font-label text-background mix-blend-difference">
              PLATE 001 · PORTRAIT
            </div>
            <div className="absolute bottom-3 right-3 font-label text-background mix-blend-difference">
              ©MMXXVI
            </div>
          </div>
        </div>
      </div>

      {/* Ticker */}
      <div className="overflow-hidden border-t border-[var(--rule)] bg-background py-4">
        <div className="marquee-track flex w-max gap-12 font-serif text-2xl md:text-3xl italic whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, r) => (
            <div key={r} className="flex items-center gap-12">
              {["Strategy", "Editorial", "AI Film", "Founder Brand", "GEO", "Systems Design", "Narrative"].map((w, i) => (
                <span key={`${r}-${i}`} className="flex items-center gap-12 text-foreground/80">
                  {w}
                  <span className="text-[var(--accent-orange)]">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 2. SELECTED WORK — Netflix-poster layout, no card reuse             */
/* ------------------------------------------------------------------ */

function SelectedWork({ onSelectProject }: { onSelectProject: (p: Project) => void }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = ["All", "Brand Strategy", "Campaigns", "Content Systems"];

  const filteredWork = featuredWork.filter((p) => {
    if (activeCategory === "All") return true;
    if (activeCategory === "Brand Strategy") {
      return p.category.toLowerCase().includes("strategy") || p.category.toLowerCase().includes("pitch");
    }
    if (activeCategory === "Campaigns") {
      return p.category.toLowerCase().includes("campaign");
    }
    if (activeCategory === "Content Systems") {
      return p.category.toLowerCase().includes("system") || p.category.toLowerCase().includes("wealth");
    }
    return true;
  });

  return (
    <section id="work" className="border-b border-[var(--rule)]">
      <div className="mx-auto max-w-[1500px] px-6 py-20 md:px-10 md:py-32">
        <SectionLabel index="III" title="Selected Work" accent="var(--accent-coral)" />
        <div className="mt-8 grid gap-6 md:grid-cols-12 reveal-init">
          <h2 className="md:col-span-7 font-serif text-5xl md:text-7xl leading-[0.95] tracking-tight">
            Six rooms.
            <br />
            <span className="italic text-foreground/60">Six different ways</span>
            <br />
            to earn a minute of attention.
          </h2>
          <p className="md:col-span-4 md:col-start-9 self-end text-foreground/70 text-lg max-w-sm">
            A featured slate from this year's strategy work: decks, campaigns and content systems
            shipped for category leaders.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="mt-12 flex flex-wrap gap-2 border-b border-[var(--rule)] pb-6 font-label reveal-init">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="rounded-full px-5 py-2 border transition-all duration-300 text-[10px] cursor-pointer hover:bg-foreground hover:text-background"
                style={{
                  borderColor: isActive ? "var(--accent-coral)" : "var(--rule)",
                  backgroundColor: isActive ? "var(--accent-coral)" : "transparent",
                  color: isActive ? "white" : "var(--foreground)",
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredWork.map((p) => (
            <a
              key={p.title}
              href={p.href}
              onClick={(e) => {
                e.preventDefault();
                onSelectProject(p);
              }}
              className="group relative block aspect-[3/4] overflow-hidden rounded-sm bg-card border border-[var(--rule)] shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl reveal-init"
            >
              {p.cover && (
                <img
                  src={p.cover}
                  alt={p.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              )}
              <div
                className="absolute inset-0 transition-opacity duration-500"
                style={{
                  background: `linear-gradient(180deg, color-mix(in oklab, ${p.accent} 30%, transparent) 0%, transparent 35%, rgba(0,0,0,0.78) 100%)`,
                }}
              />
              <div className="relative flex h-full flex-col justify-between p-6 text-background">
                <div className="flex items-start justify-between font-label">
                  <span className="rounded-full bg-background/15 px-2 py-1 backdrop-blur-md">{p.number}</span>
                  <span className="rounded-full border border-background/30 px-2 py-1 backdrop-blur-md">{p.category}</span>
                </div>
                <div>
                  <div className="mb-4 inline-block h-2 w-10" style={{ background: p.accent }} />
                  <h3 className="font-serif text-4xl md:text-5xl leading-none">{p.title}</h3>
                  <p className="mt-3 max-w-xs text-sm text-background/85">{p.blurb}</p>
                  <div className="mt-6 font-label flex items-center gap-2 opacity-90">
                    Open the case
                    <span className="transition-transform group-hover:translate-x-1" style={{ color: p.accent }}>→</span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. ARCHIVE — bookshelf rows                                         */
/* ------------------------------------------------------------------ */

function Archive({ onSelectProject }: { onSelectProject: (p: Project) => void }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = ["All", "Pitches & Decks", "Campaigns", "Content Systems", "Real Estate & Luxury"];

  const filteredArchive = archive.filter((p) => {
    if (activeCategory === "All") return true;
    if (activeCategory === "Pitches & Decks") {
      return p.format.toLowerCase().includes("deck") || p.format.toLowerCase().includes("pitch");
    }
    if (activeCategory === "Campaigns") {
      return p.format.toLowerCase().includes("campaign") || p.format.toLowerCase().includes("launch");
    }
    if (activeCategory === "Content Systems") {
      return p.format.toLowerCase().includes("system") || p.format.toLowerCase().includes("memo");
    }
    if (activeCategory === "Real Estate & Luxury") {
      return p.category.toLowerCase().includes("real estate") || p.category.toLowerCase().includes("luxury") || p.category.toLowerCase().includes("premium");
    }
    return true;
  });

  return (
    <section id="archive" className="border-b border-[var(--rule)]" style={{ background: "color-mix(in oklab, var(--accent-purple) 4%, var(--background))" }}>
      <div className="mx-auto max-w-[1500px] px-6 py-20 md:px-10 md:py-32">
        <SectionLabel index="IV" title="The Archive" accent="var(--accent-purple)" />

        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between reveal-init">
          <h2 className="font-serif text-5xl md:text-7xl leading-[0.95] max-w-2xl">
            Every deck.
            <span className="italic text-foreground/60"> Cataloged.</span>
          </h2>
          <div className="font-label text-foreground/60 max-w-xs space-y-1">
            <p>The Strategist's Library</p>
            <p>{archive.length} catalogued · Pitches, memos, brand systems</p>
            <p>Open shelves · Updated continuously</p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mt-12 flex flex-wrap gap-2 border-b border-[var(--rule)] pb-6 font-label reveal-init">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="rounded-full px-5 py-2 border transition-all duration-300 text-[10px] cursor-pointer hover:bg-foreground hover:text-background"
                style={{
                  borderColor: isActive ? "var(--accent-purple)" : "var(--rule)",
                  backgroundColor: isActive ? "var(--accent-purple)" : "transparent",
                  color: isActive ? "white" : "var(--foreground)",
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Plate grid — every deck cataloged */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredArchive.map((p) => (
            <a
              key={p.title}
              href={p.href}
              onClick={(e) => {
                e.preventDefault();
                onSelectProject(p);
              }}
              className="group relative flex flex-col overflow-hidden rounded-sm border border-[var(--rule)] bg-card shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl reveal-init"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                {p.cover && (
                  <img
                    src={p.cover}
                    alt={p.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover grayscale-[35%] transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  />
                )}
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(180deg, color-mix(in oklab, ${p.accent} 30%, transparent) 0%, transparent 40%, rgba(0,0,0,0.7) 100%)`,
                  }}
                />

                {/* Library card header */}
                <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 pt-4 font-label text-background">
                  <span className="rounded-full bg-background/15 px-2 py-1 backdrop-blur-md">A.{p.number}</span>
                  <span className="rounded-full border border-background/30 px-2 py-1 backdrop-blur-md">{p.format}</span>
                </div>

                {/* Foot */}
                <div className="absolute inset-x-0 bottom-0 px-4 pb-4 text-background">
                  <div className="mb-2 inline-block h-1.5 w-8" style={{ background: p.accent }} />
                  <h3 className="font-serif text-3xl leading-[0.95] tracking-tight">{p.title}</h3>
                  <p className="mt-1 font-label text-background/80">{p.category}</p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-[var(--rule)] bg-card p-4 font-label">
                <span className="flex items-center gap-2 text-foreground/65">
                  <span className="inline-block h-2 w-2 rounded-full" style={{ background: p.accent }} />
                  {p.year}
                </span>
                <span className="text-foreground/60 transition-colors group-hover:text-foreground">
                  Open deck →
                </span>
              </div>

              {/* Hover blurb overlay */}
              <div className="pointer-events-none absolute inset-x-3 bottom-20 translate-y-2 rounded-sm border border-background/30 bg-foreground/90 p-3 text-xs text-background opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {p.blurb}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. AI VIDEOS & SCRIPTS                                              */
/* ------------------------------------------------------------------ */

function AIVideos() {
  return (
    <section id="films" className="ink-flip border-b border-[var(--rule)] bg-foreground text-background">
      <div className="mx-auto max-w-[1500px] px-6 py-20 md:px-10 md:py-32 reveal-init">
        <div className="flex items-center gap-4 font-label text-background/70">
          <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: "var(--accent-yellow)" }} />
          <span>Chapter V</span>
          <span className="h-px flex-1 bg-background/20" />
          <span>AI Videos &amp; Scripts</span>
        </div>

        <h2 className="mt-10 font-serif text-6xl md:text-[8rem] leading-[0.9] tracking-tight">
          AI VIDEOS
          <br />
          <span className="italic" style={{ color: "var(--accent-yellow)" }}>&amp; scripts</span>
        </h2>

        <p className="mt-8 max-w-xl text-background/70 text-lg">
          Generative film systems built for brands: concept, script, shotlist, and edit
          assembled with AI as a co-director.
        </p>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {aiVideos.map((v, i) => (
            <a
              key={v.title}
              href={v.href}
              target="_blank"
              rel="noreferrer"
              className="group relative flex flex-col overflow-hidden rounded-sm border border-background/15 bg-background/[0.03] transition-all duration-500 hover:-translate-y-1 hover:border-[var(--accent-yellow)]/60"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={v.cover}
                  alt={v.title}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />
                <div
                  className="pointer-events-none absolute inset-0 mix-blend-multiply opacity-60 transition-opacity duration-500 group-hover:opacity-30"
                  style={{ background: `linear-gradient(180deg, transparent 30%, ${v.accent ?? "var(--accent-yellow)"} 130%)` }}
                />
                <div className="absolute left-4 top-4 flex items-center gap-2 font-label text-background">
                  <span className="rounded-full bg-background/15 px-2 py-1 backdrop-blur-md">Reel {String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="absolute right-4 top-4 font-label text-background/90">
                  <span className="rounded-full border border-background/25 px-2 py-1 backdrop-blur-md">{v.meta}</span>
                </div>
                <div className="absolute left-4 bottom-4 right-4 flex items-end justify-between">
                  <span
                    className="rounded-sm px-3 py-1 font-label text-foreground"
                    style={{ background: v.accent ?? "var(--accent-yellow)" }}
                  >
                    {v.brand}
                  </span>
                </div>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-6">
                <h3 className="font-serif text-3xl md:text-4xl leading-tight">{v.title}</h3>
                <p className="text-sm text-background/65 leading-relaxed">{v.description}</p>
                <div className="mt-auto flex items-center justify-between pt-4 font-label text-background/70">
                  <span>Open the reel</span>
                  <span className="transition-transform group-hover:translate-x-1" style={{ color: v.accent ?? "var(--accent-yellow)" }}>
                    →
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 5. CONTENT LIBRARY                                                  */
/* ------------------------------------------------------------------ */

function ContentLibrary() {
  return (
    <section id="library" className="border-b border-[var(--rule)]">
      <div className="mx-auto max-w-[1500px] px-6 py-20 md:px-10 md:py-32 reveal-init">
        <SectionLabel index="VI" title="The Content Library" accent="var(--accent-teal)" />

        <div className="mt-8 grid gap-10 md:grid-cols-12 items-end">
          <h2 className="md:col-span-8 font-serif text-5xl md:text-7xl leading-[0.95]">
            Eighty articles.
            <br />
            <span className="italic text-foreground/60">Eight verticals.</span>
          </h2>
          <p className="md:col-span-4 text-foreground/70">
            Editorial covers, each opening into a working catalog. Long-form,
            short-form, ghostwritten, ranked.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contentLibrary.map((c, i) => {
            const accent = c.accent ?? "var(--accent-coral)";
            return (
              <a
                key={c.title}
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="group relative flex flex-col overflow-hidden rounded-sm border border-[var(--rule)] bg-card shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
                style={{ boxShadow: "0 1px 0 var(--rule)" }}
              >
                {/* Magazine cover */}
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={c.cover}
                    alt={c.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(180deg, color-mix(in oklab, ${accent} 35%, transparent) 0%, color-mix(in oklab, ${accent} 5%, transparent) 35%, rgba(0,0,0,0.55) 100%)`,
                    }}
                  />

                  {/* Masthead */}
                  <div className="absolute inset-x-0 top-0 px-5 pt-5 text-background">
                    <div className="flex items-baseline justify-between font-label">
                      <span>The Library</span>
                      <span>№ {String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <div className="mt-1 h-px w-full bg-background/40" />
                  </div>

                  {/* Cover title */}
                  <div className="absolute inset-x-0 bottom-0 px-5 pb-5 text-background">
                    <p className="font-label text-background/85">{c.meta}</p>
                    <h3 className="mt-2 font-serif text-5xl leading-[0.9] tracking-tight">
                      {c.title}
                    </h3>
                    <p className="mt-2 font-serif italic text-lg text-background/90">articles</p>
                  </div>

                </div>

                {/* Footer strip */}
                <div className="flex items-center justify-between gap-3 border-t border-[var(--rule)] bg-card p-4 font-label">
                  <span className="flex items-center gap-2 text-foreground/70">
                    <span className="inline-block h-2 w-2 rounded-full" style={{ background: accent }} />
                    {c.count}
                  </span>
                  <span className="text-foreground/60 transition-colors group-hover:text-foreground">
                    Open →
                  </span>
                </div>

                {/* Tooltip-style description on hover */}
                <div
                  className="pointer-events-none absolute inset-x-3 bottom-20 translate-y-2 rounded-sm border border-background/30 bg-foreground/90 p-3 text-xs text-background opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                >
                  {c.description}
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 6. BRAND UNIVERSE — wordmark marquee wall                           */
/* ------------------------------------------------------------------ */

const BRAND_COLORS: Record<string, string> = {
  "Amul": "#E31D23",
  "Caesarstone": "#4a5568",
  "VinFast": "#00529C",
  "Nykaa Man": "#FC2779",
  "Relaxo": "#0A54A4",
  "Krisumi": "#B3924C",
  "Wonder Cement": "#E21836",
  "Microtek": "#005DAA",
  "EuroSchool": "#003A70",
  "Nuvama": "#6B21A8",
  "Emkay Global": "#0f766e",
  "ATS": "#15803d",
  "Hariom Pipes": "#b45309",
  "Daewoo": "#1e3a8a",
  "Motofyx": "#be123c",
  "Bark Out Loud": "#c2410c",
  "Landmark": "#db2777",
  "RV Limousine": "#171717",
  "Capitol Real Estate": "#1e3a8a",
  "MSK Real Estate": "#047857",
  "Binary Wall": "#1d4ed8",
  "21 Shots": "#e11d48",
};

function BrandUniverse() {
  return _BrandUniverseInner();
}

function BrandTile({ brand: b, index: i }: { brand: Brand; index: number }) {
  const [imgFailed, setImgFailed] = useState(false);
  const logoUrl = b.logoUrl || (b.domain ? `https://logo.clearbit.com/${b.domain}` : null);
  const brandColor = BRAND_COLORS[b.name] || "var(--accent-orange)";

  return (
    <div className="group relative border-r border-b border-[var(--rule)] aspect-[5/3] overflow-hidden bg-card">
      {/* Dynamic brand color radial wash on hover */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: `radial-gradient(120% 80% at 50% 100%, color-mix(in oklab, ${brandColor} 18%, transparent), transparent 70%)` }}
      />

      {/* Logo or wordmark */}
      <div className="absolute inset-0 flex items-center justify-center p-8 transition-all duration-500 group-hover:opacity-0 group-hover:scale-95">
        {logoUrl && !imgFailed ? (
          <img
            src={logoUrl}
            alt={`${b.name} logo`}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="max-h-12 md:max-h-16 max-w-[70%] object-contain grayscale opacity-85 transition-all duration-500 group-hover:opacity-100 group-hover:scale-105 group-hover:grayscale-0 dark:invert dark:brightness-200 dark:contrast-200"
          />
        ) : (
          <span className="font-serif text-3xl md:text-4xl text-foreground tracking-tight text-center transition-all duration-500 group-hover:scale-105">
            {b.name}
          </span>
        )}
      </div>

      {/* Plaque number */}
      <span className="absolute left-4 top-3 font-label text-foreground/35">
        № {String(i + 1).padStart(2, "0")}
      </span>

      {/* Hover reveal — credit plaque */}
      <div
        className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0"
        style={{ background: `color-mix(in oklab, ${brandColor} 8%, var(--card))` }}
      >
        <span className="font-label text-foreground/55">{b.type}</span>
        <h3 className="mt-2 font-serif text-3xl md:text-4xl leading-tight">{b.name}</h3>
        <span className="mt-1 font-label text-foreground/70">{b.category}</span>
        <span className="mt-4 inline-block h-0.5 w-10" style={{ background: brandColor }} />
      </div>
    </div>
  );
}

function _BrandUniverseInner() {
  return (
    <section className="border-b border-[var(--rule)]" style={{ background: "color-mix(in oklab, var(--accent-orange) 4%, var(--background))" }}>
      <div className="mx-auto max-w-[1500px] px-6 py-20 md:px-10 md:py-32 reveal-init">
        <SectionLabel index="VII" title="The Wall of Fame" accent="var(--accent-orange)" />

        <div className="mt-8 grid gap-10 md:grid-cols-12 items-end">
          <h2 className="md:col-span-8 font-serif text-5xl md:text-7xl leading-[0.95] max-w-3xl">
            Twenty-two rooms.
            <span className="italic text-foreground/60"> One operator.</span>
          </h2>
          <p className="md:col-span-4 text-foreground/70">
            A monochrome roll-call of the brands that trusted the system:
            categories, formats, and the work shipped for each.
          </p>
        </div>

        <div className="mt-14 border-t border-l border-[var(--rule)] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
          {brands.map((b, i) => (
            <BrandTile key={b.name} brand={b} index={i} />
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-2 font-label text-foreground/55">
          <span>{brands.length} brands · 11 categories</span>
          <span className="hidden md:inline">·</span>
          <span>Strategy · Editorial · Film · Founder Brand</span>
          <span className="hidden md:inline">·</span>
          <span>Selected references available on request</span>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 7. SYSTEMS — full-bleed diagrams                                    */
/* ------------------------------------------------------------------ */

const systems = [
  {
    name: "The Content Engine",
    code: "SYS·01",
    accent: "var(--accent-coral)",
    pillars: ["Intake", "Strategy", "Editorial", "Distribution", "Compounding"],
    blurb: "An always-on factory for branded content. Briefs in. Ranked, repurposed, attributed content out.",
  },
  {
    name: "The GEO Engine",
    code: "SYS·02",
    accent: "var(--accent-purple)",
    pillars: ["Prompts", "Entities", "Citations", "Schema", "Surfacing"],
    blurb: "Generative Engine Optimization. Built so AI search models cite your brand by name.",
  },
  {
    name: "The Founder Engine",
    code: "SYS·03",
    accent: "var(--accent-teal)",
    pillars: ["Voice", "Narrative", "Cadence", "Proof", "Pipeline"],
    blurb: "A founder-brand operating system. Turns thought-leadership into measurable demand.",
  },
];

const PILLAR_DESCRIPTIONS: Record<string, Record<string, string>> = {
  "SYS·01": {
    "Intake": "Capturing raw insights from client briefs, founder notes, and brand workshops to form a structured intake database.",
    "Strategy": "Analyzing audience intent, search footprints, and competitor gaps to define a unique angle of attack.",
    "Editorial": "Drafting high-quality cornerstone essays, case studies, and visual newsletters that resonate with industry peers.",
    "Distribution": "Deploying assets across newsletters, LinkedIn, and media channels to maximize reach and attribution.",
    "Compounding": "Monitoring performance and repurposing top assets to build a self-sustaining traffic and authority loop."
  },
  "SYS·02": {
    "Prompts": "Structuring semantic prompts that modern Generative AI search systems use when fetching brand info.",
    "Entities": "Establishing the brand as a key recognized entity within Google and AI knowledge bases.",
    "Citations": "Securing mentions and backlinks from high-authority index domains to act as citations in AI outputs.",
    "Schema": "Configuring semantic schema markup and entity references to make data easily parsed by LLM scrapers.",
    "Surfacing": "Optimizing context windows so that searches for category solutions surface your brand by name."
  },
  "SYS·03": {
    "Voice": "Distilling the founder's authentic experiences, stories, and vocabulary into a consistent brand voice guideline.",
    "Narrative": "Building a core message framework that connects personal journeys with business value propositions.",
    "Cadence": "Maintaining a reliable, high-signal content calendar to build trust and compound memory over time.",
    "Proof": "Interweaving case studies, testimonials, and verified outcomes to validate claims organically.",
    "Pipeline": "Aligning thought-leadership posts with direct conversion pathways to drive high-intent inbound leads."
  }
};

function Systems() {
  return (
    <section id="systems" className="border-b border-[var(--rule)]">
      <div className="mx-auto max-w-[1500px] px-6 pt-20 md:px-10 md:pt-32 reveal-init">
        <SectionLabel index="VIII" title="The Systems" accent="var(--accent-coral)" />
        <h2 className="mt-8 font-serif text-5xl md:text-7xl leading-[0.95] max-w-3xl">
          Not retainers.
          <br />
          <span className="italic text-foreground/60">Operating systems</span> for attention.
        </h2>
      </div>

      <div>
        {systems.map((s, i) => (
          <div
            key={s.name}
            className="border-t border-[var(--rule)] py-20 md:py-32"
            style={{ background: `color-mix(in oklab, ${s.accent} 6%, var(--background))` }}
          >
            <div className="mx-auto max-w-[1500px] px-6 md:px-10 grid gap-10 md:grid-cols-12 reveal-init">
              <div className="md:col-span-4 flex flex-col gap-6">
                <span className="font-label" style={{ color: s.accent }}>{s.code}</span>
                <h3 className="font-serif text-5xl md:text-6xl leading-[0.95]">{s.name}</h3>
                <p className="text-foreground/70 max-w-sm">{s.blurb}</p>
              </div>
              <div className="md:col-span-8">
                <div className="grid grid-cols-5 gap-2 md:gap-4 items-stretch">
                  {s.pillars.map((p, idx) => (
                    <div
                      key={p}
                      className="group/pillar relative rounded-sm border border-[var(--rule)] bg-card p-3 md:p-5 flex flex-col justify-between min-h-[160px] md:min-h-[230px] overflow-hidden transition-all duration-500 hover:shadow-lg hover:border-foreground/30"
                      style={{ transform: `translateY(${idx % 2 === 0 ? 0 : 20}px)` }}
                    >
                      <span className="font-label text-foreground/40">{String(idx + 1).padStart(2, "0")}</span>
                      
                      <div className="flex flex-col gap-2 mt-auto transition-transform duration-300 group-hover/pillar:-translate-y-1">
                        <span className="font-serif text-lg md:text-2xl leading-tight font-medium" style={{ color: s.accent }}>{p}</span>
                        <p className="text-[10px] md:text-[11px] text-foreground/65 leading-relaxed opacity-0 max-h-0 overflow-hidden transition-all duration-500 group-hover/pillar:opacity-100 group-hover/pillar:max-h-32">
                          {PILLAR_DESCRIPTIONS[s.code]?.[p] || "Core pillar of the system designed for compounding attention."}
                        </p>
                      </div>

                      <span
                        className="absolute bottom-0 left-0 h-1 w-full transition-all duration-300 group-hover/pillar:h-1.5"
                        style={{ background: s.accent, opacity: 0.8 }}
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-8 flex items-center gap-4 font-label text-foreground/60">
                  <span className="h-px flex-1" style={{ background: s.accent, opacity: 0.4 }} />
                  flow → compounding outcomes
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 8. ABOUT — magazine spread                                          */
/* ------------------------------------------------------------------ */

const stats = [
  { k: "6+", v: "Years building brands" },
  { k: "20+", v: "Brands operated for" },
  { k: "3.5×", v: "Average ROI delivered" },
  { k: "45%", v: "Organic growth lift" },
  { k: "80+", v: "Long-form articles shipped" },
];

function About() {
  return (
    <section id="about" className="border-b border-[var(--rule)]">
      <div className="mx-auto max-w-[1500px] px-6 py-20 md:px-10 md:py-32 reveal-init">
        <SectionLabel index="II" title="The Operator" accent="var(--accent-yellow)" />

        <div className="mt-12 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-2 font-label text-foreground/60">
            A note from the editor
          </div>
          <div className="md:col-span-7">
            <p className="font-serif text-3xl md:text-5xl leading-[1.1]">
              <span className="italic text-foreground/60">I'm</span> Harsh, a marketing strategist who treats content
              like infrastructure. I design the system, write the cornerstone, and stay
              long enough to <span style={{ color: "var(--accent-yellow)" }}>see it compound.</span>
            </p>
            <p className="mt-8 max-w-xl text-lg text-foreground/75">
              Over six years, I've sat between the founder's keyboard and the brand's
              audience for category leaders in surfaces, dairy, wealth, automotive,
              education and SaaS. I don't believe in single-channel wins. I build the
              engine, then I tune it.
            </p>
          </div>
          <div className="md:col-span-3 border-l border-[var(--rule)] pl-6">
            <p className="font-label text-foreground/60">Disciplines</p>
            <ul className="mt-4 space-y-2 font-serif text-xl italic">
              <li>Brand &amp; positioning</li>
              <li>Editorial systems</li>
              <li>AI film direction</li>
              <li>GEO &amp; entity SEO</li>
              <li>Founder-led growth</li>
            </ul>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-5 gap-px bg-[var(--rule)] border border-[var(--rule)]">
          {stats.map((s) => (
            <div key={s.v} className="bg-background p-6 md:p-8">
              <div className="font-serif text-5xl md:text-7xl leading-none">{s.k}</div>
              <div className="mt-3 font-label text-foreground/60">{s.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 9. CONTACT — closing experience                                     */
/* ------------------------------------------------------------------ */

function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden"
      style={{
        background:
          "radial-gradient(60% 60% at 20% 20%, color-mix(in oklab, var(--accent-orange) 22%, transparent) 0%, transparent 60%), radial-gradient(60% 60% at 80% 80%, color-mix(in oklab, var(--accent-purple) 22%, transparent) 0%, transparent 60%), var(--background)",
      }}
    >
      <div className="mx-auto max-w-[1500px] px-6 py-24 md:px-10 md:py-40 grid gap-12 md:grid-cols-12 items-center reveal-init">
        <div className="md:col-span-7">
          <SectionLabel index="IX" title="The Final Spread" accent="var(--accent-orange)" />
          <h2 className="mt-10 font-serif text-6xl md:text-[7.5rem] leading-[0.9] tracking-tight">
            Let's build
            <br />
            <span className="italic">something</span>
            <br />
            people <span style={{ color: "var(--accent-orange)" }}>remember.</span>
          </h2>
          <p className="mt-10 font-serif italic text-2xl md:text-3xl text-foreground/75 max-w-xl">
            "I don't build content.
            <br />
            I build systems that earn attention."
          </p>
        </div>

        <div className="md:col-span-5">
          <div className="rounded-2xl border border-[var(--rule)] bg-card/60 backdrop-blur-xl p-8 md:p-10 shadow-2xl">
            <p className="font-label text-foreground/60">Direct correspondence</p>

            <CopyLine label="Email" value="harsh200108@gmail.com" />
            <CopyLine label="Phone" value="+91 8650849271" />

            <div className="mt-8 flex flex-wrap gap-3 font-label">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSfvxAe8LCspqpUdAhX4bpUIDDxfeClpVVPFgISBub0n7hYDgg/viewform?usp=sharing&ouid=109959568430092577015"
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-foreground text-background px-5 py-3 hover:opacity-90"
              >
                Start a project ↗
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-[var(--rule)] px-5 py-3 hover:bg-foreground hover:text-background transition-colors"
              >
                LinkedIn ↗
              </a>
            </div>

            <div className="mt-10 font-label text-foreground/60">
              <p className="text-foreground/40">Based</p>
              <p className="mt-1 text-foreground">India · Remote-first</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CopyLine({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    try {
      navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <button
      onClick={handleCopy}
      className="group mt-6 flex w-full items-baseline justify-between gap-4 border-b border-[var(--rule)] pb-3 text-left cursor-pointer focus:outline-none"
    >
      <span className="font-label text-foreground/60">{label}</span>
      <span className="font-serif text-2xl md:text-3xl truncate group-hover:text-[var(--accent-orange)] transition-colors">
        {value}
      </span>
      <span className="font-label opacity-0 group-hover:opacity-100 transition-opacity">
        {copied ? "Copied! ✓" : "Copy ⧉"}
      </span>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Colophon                                                            */
/* ------------------------------------------------------------------ */

function Colophon() {
  return (
    <footer className="border-t border-[var(--rule)] bg-background">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10 py-10 grid gap-6 md:grid-cols-3 font-label text-foreground/60">
        <p>© MMXXVI, Harsh Mishra.</p>
        <p className="md:text-center">Set in Instrument Serif &amp; Switzer.</p>
        <p className="md:text-right">Content Marketing &amp; Strategy Portfolio.</p>
      </div>
    </footer>
  );
}
