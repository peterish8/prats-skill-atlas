"use client";

import { useEffect, useMemo, useRef, useState, lazy, Suspense } from "react";
import Link from "next/link";
import {
  NavigationLink,
  usePageLocation,
  useCatalogFilters,
} from "./lib/navigation";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCheck,
  ChevronDown,
  ChevronRight,
  Code2,
  Compass,
  Copy,
  Database,
  ExternalLink,
  FileCode2,
  FileText,
  Folder,
  FolderOpen,
  GitBranch as Github,
  Grid2X2,
  Layers3,
  LayoutTemplate,
  List,
  Menu,
  Orbit,
  Palette,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sprout,
  Terminal,
  Workflow,
  Wrench,
  X,
  Plug,
} from "lucide-react";
import data from "./generated/catalog.json";
import { FlowShader } from "./FlowShader";
import { SkillDisc } from "./SkillDisc";
import {
  filterSkills,
  humanize,
  markdownHeadings,
} from "../scripts/catalog.mjs";

type Skill = (typeof data.skills)[number];
type Category = (typeof data.categories)[number];
type PackageFile = { path: string; bytes: number; document?: string };
export type Variant = {
  source: string;
  sourceUrl: string;
  document: string;
  files: PackageFile[];
};
export type Detail = { name: string; variants: Record<string, Variant> };
export type Document = { body: string; raw: string };
const Reader = lazy(() => import("./Reader"));
const repo = "https://github.com/peterish8/prats-skill-atlas";
const icons: Record<string, typeof Folder> = {
  workflow: Workflow,
  layers: Layers3,
  database: Database,
  palette: Palette,
  terminal: Terminal,
  book: BookOpen,
  layout: LayoutTemplate,
  plug: Plug,
  phone: Smartphone,
  compass: Compass,
  sprout: Sprout,
  search: Search,
  shield: ShieldCheck,
  sparkles: Sparkles,
  check: CheckCheck,
  wrench: Wrench,
  folder: Folder,
};

function CategoryIcon({
  category,
  size = 18,
}: {
  category?: Category;
  size?: number;
}) {
  const Icon = icons[category?.icon || "folder"] || Folder;
  return <Icon size={size} strokeWidth={1.6} aria-hidden="true" />;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const location = usePageLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="Prats Skill Atlas home">
        <span className="brand-mark">
          <FolderOpen size={22} strokeWidth={1.65} />
        </span>
        <span>
          prats<span className="brand-secondary"> / skill atlas</span>
        </span>
      </Link>
      <button
        className="icon-button mobile-menu"
        aria-expanded={open}
        aria-controls="site-nav"
        aria-label={open ? "Close navigation" : "Open navigation"}
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      <nav
        id="site-nav"
        className={open ? "open" : ""}
        aria-label="Main navigation"
      >
        <NavigationLink href="/">Overview</NavigationLink>
        <NavigationLink href="/library">Library</NavigationLink>
        <NavigationLink href="/glossary">A–Z glossary</NavigationLink>
        <NavigationLink href="/experimental">Lab</NavigationLink>
        <NavigationLink href="/install">How to install</NavigationLink>
        <a href={repo} target="_blank" rel="noreferrer" className="github-link">
          <Github size={16} /> GitHub <ArrowUpRight size={14} />
        </a>
      </nav>
    </header>
  );
}

// A wide footer stage: tagline and address up top, a giant wordmark over a
// flowing field whose light pool follows the cursor.
export function Footer() {
  return (
    <footer className="site-footer">
      <FlowShader
        className="footer-shader"
        colors={["#f7f9fe", "#e2eafc", "#c1d3fe", "#7f9cf8"]}
        glow={[0.3, 0.3]}
        glowStrength={0.85}
        followPointer
      />
      <div className="footer-top">
        <p>Read it, then make it yours.</p>
        <Link href="/library" className="footer-address">
          prats-skills-atlas.vercel.app
        </Link>
      </div>
      <div className="footer-bottom">
        <span className="footer-wordmark" aria-hidden="true">
          Atlas
        </span>
        <div className="footer-meta">
          <Link href="/" className="footer-brand">
            <span className="brand-mark">
              <FolderOpen size={20} strokeWidth={1.65} />
            </span>
            <span>
              Prats Skill Atlas
              <small>
                {data.skillCount} skills for Claude, Codex and Agents
              </small>
            </span>
          </Link>
          <hr />
          <div className="footer-links">
            <span>© {new Date().getFullYear()} Prats</span>
            <nav aria-label="Footer">
              <Link href="/library">Library</Link>
              <Link href="/glossary">A–Z glossary</Link>
              <Link href="/experimental">Experimental world</Link>
              <Link href="/install">How to install</Link>
            </nav>
            <nav aria-label="Source">
              <a href={repo} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a
                href={`${repo}/commit/${data.revision}`}
                target="_blank"
                rel="noreferrer"
              >
                Source {data.revision.slice(0, 7)}
              </a>
              <a href="/licenses/inter-OFL.txt">Font licenses</a>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Sidebar({
  category,
  subcategory,
  select,
}: {
  category: string;
  subcategory: string;
  select: (category: string, subcategory?: string) => void;
}) {
  const [expanded, setExpanded] = useState<string[]>(
    category ? [category] : [],
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const disclosure = useRef<HTMLButtonElement>(null);
  const choose = (id: string, folder = "") => {
    select(id, folder);
    if (mobileOpen) {
      setMobileOpen(false);
      disclosure.current?.focus({ preventScroll: true });
    }
  };
  useEffect(() => {
    if (category)
      setExpanded((old) => (old.includes(category) ? old : [...old, category]));
    else setExpanded([]);
  }, [category]);
  return (
    <aside className="folder-browser" aria-label="Skill folders">
      <button
        className="folder-disclosure"
        ref={disclosure}
        aria-expanded={mobileOpen}
        aria-controls="folder-panel"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        <FolderOpen size={18} />
        <span>
          {data.categories.find((c) => c.id === category)?.label ||
            "Browse folders"}
        </span>
        <span className="count">{data.categories.length}</span>
        <ChevronDown size={16} />
      </button>
      <div className="sidebar" id="folder-panel" data-open={mobileOpen}>
        <div className="sidebar-heading">
          THE LIBRARY <span>{data.categories.length} folders</span>
        </div>
        <button
          className={`folder-row ${!category ? "selected" : ""}`}
          onClick={() => choose("")}
        >
          <Grid2X2 size={17} />
          <span>All skills</span>
          <span className="count">{data.skillCount}</span>
        </button>
        <div className="folder-tree">
          {data.categories.map((c) => (
            <div key={c.id}>
              <div
                className={`category-row ${category === c.id ? "selected" : ""}`}
              >
                <button
                  className="category-select"
                  onClick={() => choose(c.id)}
                >
                  <CategoryIcon category={c} />
                  <span>{c.label}</span>
                  <span className="count">{c.count}</span>
                </button>
                <button
                  className="tree-toggle"
                  onClick={() =>
                    setExpanded((old) =>
                      old.includes(c.id)
                        ? old.filter((id) => id !== c.id)
                        : [...old, c.id],
                    )
                  }
                  aria-label={`${expanded.includes(c.id) ? "Collapse" : "Expand"} ${c.label}`}
                  aria-expanded={expanded.includes(c.id)}
                >
                  {expanded.includes(c.id) ? (
                    <ChevronDown size={13} />
                  ) : (
                    <ChevronRight size={13} />
                  )}
                </button>
              </div>
              {expanded.includes(c.id) && (
                <div className="subfolders">
                  {c.subcategories.map((sub) => (
                    <button
                      key={sub.id}
                      className={
                        subcategory === sub.id && category === c.id
                          ? "selected"
                          : ""
                      }
                      onClick={() => choose(c.id, sub.id)}
                    >
                      <span>{humanize(sub.id)}</span>
                      <span>{sub.count}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        <Link className="sidebar-note" href="/install">
          <BookOpen size={19} />
          <strong>A small skill. A useful start.</strong>
          <span>
            Choose a few skills that fit your work. You can always add more.
          </span>
          <span className="text-action">
            Installation guide <ArrowRight size={14} />
          </span>
        </Link>
      </div>
    </aside>
  );
}

function RuntimeBadges({ runtimes }: { runtimes: string[] }) {
  return (
    <div className="runtime-badges">
      {runtimes.map((r) => (
        <span
          key={r}
          className={`badge runtime-${r.toLowerCase()}`}
          title={`Available for ${r}`}
        >
          {r}
        </span>
      ))}
    </div>
  );
}

function SkillCard({ skill, list }: { skill: Skill; list: boolean }) {
  const category = data.categories.find((c) => c.id === skill.category);
  return (
    <Link
      href={`/skill/${encodeURIComponent(skill.name)}`}
      className={`skill-card ${list ? "list-card" : ""}`}
    >
      <div className="skill-card-top">
        <SkillDisc
          name={skill.name}
          fallback={icons[category?.icon || "folder"]}
          size={46}
        />
        <span className="skill-category">{category?.label}</span>
        <ArrowUpRight className="card-arrow" size={16} />
      </div>
      <div className="skill-card-copy">
        <h3>{skill.name}</h3>
        <p>{skill.description}</p>
      </div>
      <div className="skill-card-bottom">
        <RuntimeBadges runtimes={skill.presentIn} />
        <span className="reading-time">{skill.readingMinutes} min read</span>
      </div>
    </Link>
  );
}

export function Directory({ glossary = false }: { glossary?: boolean }) {
  const [params, setParams] = useCatalogFilters();
  const query = params.get("q") || "";
  const category = params.get("category") || "";
  const subcategory = params.get("folder") || "";
  const runtime = params.get("runtime") || "";
  const letter = glossary ? params.get("letter") || "" : "";
  const list = glossary || params.get("view") === "list";
  const [visible, setVisible] = useState(36);
  const searchRef = useRef<HTMLInputElement>(null);
  const selectedCategory = data.categories.find((c) => c.id === category);
  const results = useMemo(
    () =>
      filterSkills(data.skills, {
        query,
        category,
        subcategory,
        runtime,
        letter,
      }),
    [query, category, subcategory, runtime, letter],
  );
  useEffect(
    () => setVisible(36),
    [query, category, subcategory, runtime, letter, glossary],
  );
  useEffect(() => {
    document.title = `${glossary ? "A–Z Glossary" : "Library"} — Prats Skill Atlas`;
    const shortcut = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (
        (event.key === "/" &&
          !["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName) &&
          !target.isContentEditable) ||
        ((event.metaKey || event.ctrlKey) && event.key === "k")
      ) {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [glossary]);
  const update = (key: string, value: string, replace = false) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace });
  };
  const selectFolder = (id: string, sub = "") => {
    const next = new URLSearchParams(params);
    if (id) next.set("category", id);
    else next.delete("category");
    if (sub) next.set("folder", sub);
    else next.delete("folder");
    next.delete("letter");
    setParams(next);
  };
  return (
    <>
      <div className="page-intro library-intro">
        <span className="eyebrow">PRATS’ PERSONAL TOOLKIT</span>
        <h1>
          {glossary ? (
            <>
              Every skill, <em>A to Z.</em>
            </>
          ) : (
            <>
              The skill <em>library.</em>
            </>
          )}
        </h1>
        <p>
          {glossary
            ? "The complete index. Find a name, discover a capability, and read the full guide."
            : "Find a skill for what you’re making. Browse the folders, read the guide, and make it part of your workflow."}
        </p>
      </div>
      <section id="directory" className="directory-section">
        <div className="directory-heading">
          <div>
            <h2>{glossary ? "The skill glossary" : "Find your next skill."}</h2>
          </div>
          <span className="collection-total">
            {data.skillCount} skills in the collection
          </span>
        </div>
        <div className="directory-layout">
          <Sidebar
            category={category}
            subcategory={subcategory}
            select={selectFolder}
          />
          <div className="directory-content">
            <div className="search-toolbar">
              <div className="search-field">
                <Search size={18} />
                <input
                  ref={searchRef}
                  aria-label="Search skills"
                  placeholder="Search a skill, a task, a possibility…"
                  value={query}
                  onChange={(event) => update("q", event.target.value, true)}
                />
                {query ? (
                  <button
                    className="icon-button"
                    aria-label="Clear search"
                    onClick={() => update("q", "")}
                  >
                    <X size={16} />
                  </button>
                ) : (
                  <kbd>/</kbd>
                )}
              </div>
              <label className="runtime-filter">
                <span className="sr-only">Filter by runtime</span>
                <select
                  aria-label="Filter by runtime"
                  value={runtime}
                  onChange={(event) => update("runtime", event.target.value)}
                >
                  <option value="">All runtimes</option>
                  {data.runtimes.map((r) => (
                    <option key={r.name} value={r.name}>
                      {r.name} ({r.count})
                    </option>
                  ))}
                </select>
                <ChevronDown size={14} />
              </label>
            </div>
            {glossary && (
              <div className="alphabet" aria-label="Filter by first letter">
                <button
                  className={!letter ? "selected" : ""}
                  onClick={() => update("letter", "")}
                >
                  All
                </button>
                {"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((l) => (
                  <button
                    key={l}
                    className={letter === l ? "selected" : ""}
                    onClick={() => update("letter", l)}
                    disabled={
                      !data.skills.some((s) => s.name[0].toUpperCase() === l)
                    }
                    aria-pressed={letter === l}
                  >
                    {l}
                  </button>
                ))}
              </div>
            )}
            <div className="results-toolbar">
              <div>
                <span className="results-label">
                  {selectedCategory?.label || "All skills"}
                  {subcategory && (
                    <>
                      {" "}
                      <ChevronRight size={12} /> {humanize(subcategory)}
                    </>
                  )}
                </span>
                <span className="results-count" role="status">
                  {results.length} {results.length === 1 ? "skill" : "skills"}
                  {query ? " found" : ""}
                </span>
              </div>
              <div className="view-options">
                {(query || category || runtime || letter) && (
                  <button
                    className="reset-button"
                    onClick={() => setParams({})}
                  >
                    Reset filters <X size={12} />
                  </button>
                )}
                {!glossary && (
                  <>
                    <button
                      aria-label="Grid view"
                      aria-pressed={!list}
                      onClick={() => update("view", "")}
                    >
                      <Grid2X2 size={17} />
                    </button>
                    <button
                      aria-label="List view"
                      aria-pressed={list}
                      onClick={() => update("view", "list")}
                    >
                      <List size={19} />
                    </button>
                    <Link
                      className="world-link"
                      href={`/experimental${params.toString() ? `?${params}` : ""}`}
                    >
                      <Orbit size={16} /> 3D world <ArrowUpRight size={13} />
                    </Link>
                  </>
                )}
              </div>
            </div>
            {results.length ? (
              <div className={list ? "skill-list" : "skill-grid"}>
                {results.slice(0, visible).map((skill) => (
                  <SkillCard key={skill.name} skill={skill} list={list} />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <Search size={28} />
                <h3>No skills found.</h3>
                <p>
                  Try a broader phrase, another folder, or a different runtime.
                </p>
                <button
                  className="secondary-button"
                  onClick={() => setParams({})}
                >
                  Clear all filters
                </button>
              </div>
            )}
            {visible < results.length && (
              <div className="load-more">
                <p>
                  Showing {Math.min(visible, results.length)} of{" "}
                  {results.length} skills
                </p>
                <button
                  className="secondary-button"
                  onClick={() => setVisible((n) => n + 36)}
                >
                  Show 36 more <ChevronDown size={15} />
                </button>
              </div>
            )}
            {results.length > 0 && visible >= results.length && (
              <p className="end-note">
                You’ve explored all {results.length}{" "}
                {results.length === 1 ? "skill" : "skills"} in this view.
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function useJson<T>(url?: string, initial?: T) {
  const [state, setState] = useState<{
    url?: string;
    data?: T;
    error?: string;
  }>({ url, data: initial });
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    if (!url) return;
    if (state.url === url && state.data && retry === 0) return;
    const controller = new AbortController();
    setState({ url });
    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok)
          throw new Error("This guide could not be loaded. Please try again.");
        return response.json();
      })
      .then((result: T) => setState({ url, data: result }))
      .catch((error: Error) => {
        if (error.name !== "AbortError")
          setState({ url, error: error.message });
      });
    return () => controller.abort();
  }, [url, retry]);
  return {
    data: state.url === url ? state.data : undefined,
    error: state.url === url ? state.error : undefined,
    retry: () => setRetry((n) => n + 1),
  };
}

function CopyButton({
  text,
  label = "Copy",
}: {
  text: string;
  label?: string;
}) {
  const [status, setStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Copied");
    } catch {
      setStatus("Select and copy manually");
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(""), 2500);
  };
  return (
    <button className="copy-button" onClick={copy} aria-live="polite">
      {status === "Copied" ? <Check size={14} /> : <Copy size={14} />}
      {status || label}
    </button>
  );
}

export function SkillDetail({
  name,
  initialDetail,
  initialDocument,
}: {
  name: string;
  initialDetail: Detail;
  initialDocument: Document;
}) {
  const [params, setParams] = useCatalogFilters();
  const skill = data.skills.find((s) => s.name === name);
  const detail = useJson<Detail>(
    skill ? `/data/${skill.name}.json` : undefined,
    initialDetail,
  );
  const runtimeParam = params.get("runtime");
  const runtime =
    skill && runtimeParam && skill.presentIn.includes(runtimeParam)
      ? runtimeParam
      : skill?.defaultRuntime || "";
  const variant = detail.data?.variants[runtime];
  const requestedFile = params.get("file") || "SKILL.md";
  const currentFile = variant?.files.find(
    (f) => f.path === requestedFile && f.document,
  );
  const document = useJson<Document>(
    variant ? currentFile?.document || variant.document : undefined,
    runtime === skill?.defaultRuntime && requestedFile === "SKILL.md"
      ? initialDocument
      : undefined,
  );
  const [raw, setRaw] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [filesOpen, setFilesOpen] = useState(false);
  const [guideOptionsOpen, setGuideOptionsOpen] = useState(false);
  const [fileQuery, setFileQuery] = useState("");
  const readerRef = useRef<HTMLDivElement>(null);
  const location = usePageLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
    setRaw(false);
    setSummaryOpen(false);
    setFilesOpen(false);
    setFileQuery("");
    documentTitle();
    function documentTitle() {
      window.document.title = `${skill?.name || "Skill not found"} — Prats Skill Atlas`;
    }
  }, [name, skill]);
  useEffect(() => {
    if (document.data && location.hash) {
      let id = location.hash.slice(1);
      try {
        id = decodeURIComponent(id);
      } catch {
        /* keep the raw fragment */
      }
      window.document.getElementById(id)?.scrollIntoView();
    }
  }, [document.data, location.hash]);
  if (!skill) return <NotFound />;
  const category = data.categories.find((c) => c.id === skill.category)!;
  const headings = document.data ? markdownHeadings(document.data.body) : [];
  const file = currentFile?.path || "SKILL.md";
  const changeFile = (value: string, hash = "") => {
    const next = new URLSearchParams(params);
    if (value === "SKILL.md") next.delete("file");
    else next.set("file", value);
    setParams(next);
    setRaw(false);
    setFilesOpen(false);
    if (hash) window.location.hash = hash;
    else readerRef.current?.scrollIntoView({ block: "start" });
  };
  const matchingFiles =
    variant?.files.filter((f) =>
      f.path.toLowerCase().includes(fileQuery.toLowerCase()),
    ) || [];
  return (
    <div className="detail-page">
      <Link
        className="back-link"
        href={`/library?category=${skill.category}#directory`}
      >
        <ArrowLeft size={15} /> Back to {category.label}
      </Link>
      <div className="breadcrumbs">
        <Link href="/library">Library</Link>
        <ChevronRight size={12} />
        <Link href={`/library?category=${skill.category}#directory`}>
          {category.label}
        </Link>
        <ChevronRight size={12} />
        <Link
          href={`/library?category=${skill.category}&folder=${skill.subcategory}#directory`}
        >
          {humanize(skill.subcategory)}
        </Link>
      </div>
      <div className="detail-heading">
        <SkillDisc
          name={skill.name}
          fallback={icons[category.icon] || Folder}
          size={72}
        />
        <div>
          <span className="eyebrow">A SKILL FROM THE ATLAS</span>
          <h1>{skill.name}</h1>
        </div>
      </div>
      <p className="detail-description">
        {skill.description.length > 350 && !summaryOpen
          ? `${skill.description.slice(0, 350).replace(/\s+\S*$/, "")}…`
          : skill.description}
      </p>
      {skill.description.length > 350 && (
        <button
          className="summary-toggle"
          onClick={() => setSummaryOpen(!summaryOpen)}
          aria-expanded={summaryOpen}
        >
          {summaryOpen ? "Show less" : "Read full summary"}{" "}
          <ChevronDown size={12} />
        </button>
      )}
      <div className="detail-meta">
        <RuntimeBadges runtimes={skill.presentIn} />
        <span>{skill.readingMinutes} min read</span>
        <span>{variant?.files.length ?? skill.fileCount} package files</span>
      </div>
      <div className="detail-layout">
        <aside className="detail-sidebar">
          <label className="version-label">
            Runtime version
            <select
              aria-label="Runtime version"
              value={runtime}
              onChange={(event) => {
                const next = new URLSearchParams();
                next.set("runtime", event.target.value);
                setParams(next);
                setRaw(false);
              }}
            >
              {data.runtimes
                .filter((r) => skill.presentIn.includes(r.name))
                .map((r) => (
                  <option key={r.name}>{r.name}</option>
                ))}
            </select>
          </label>
          <p className="variant-note">
            Read the version packaged for your agent. Instructions can differ
            between runtimes.
          </p>
          <button
            className="guide-disclosure"
            aria-expanded={guideOptionsOpen}
            aria-controls="guide-options"
            onClick={() => setGuideOptionsOpen(!guideOptionsOpen)}
          >
            <BookOpen size={16} /> Contents & package files{" "}
            <ChevronDown size={15} />
          </button>
          <div
            className="guide-options"
            id="guide-options"
            data-open={guideOptionsOpen}
          >
            <div className="toc">
              <span className="sidebar-heading">IN THIS GUIDE</span>
              {file !== "SKILL.md" && (
                <button
                  className="text-action"
                  onClick={() => changeFile("SKILL.md")}
                >
                  <ArrowLeft size={13} /> Main skill guide
                </button>
              )}
              {headings.length ? (
                headings.map((h) => (
                  <a
                    key={h.id}
                    href={`#${h.id}`}
                    className={`toc-level-${h.level}`}
                  >
                    {h.text}
                  </a>
                ))
              ) : (
                <span className="muted">No section headings</span>
              )}
            </div>
            <div className="detail-source">
              <span className="sidebar-heading">THE PACKAGE</span>
              <button
                className="text-action"
                onClick={() => setFilesOpen(!filesOpen)}
                aria-expanded={filesOpen}
              >
                <FolderOpen size={15} /> Browse package files
              </button>
              {variant && (
                <a
                  className="text-action"
                  href={variant.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={15} /> View on GitHub <ArrowUpRight size={13} />
                </a>
              )}
            </div>
          </div>
        </aside>
        <div className="reader-column">
          {requestedFile !== "SKILL.md" && variant && !currentFile && (
            <p className="notice" role="status">
              That document is unavailable in this runtime. Showing the main
              guide.
            </p>
          )}
          {filesOpen && variant && (
            <section className="package-browser">
              <div className="package-heading">
                <h2>
                  Package files <span>{variant.files.length}</span>
                </h2>
                <button
                  className="icon-button"
                  aria-label="Close package browser"
                  onClick={() => setFilesOpen(false)}
                >
                  <X size={18} />
                </button>
              </div>
              <input
                className="file-search"
                aria-label="Search package files"
                placeholder="Find a reference, script, or asset…"
                value={fileQuery}
                onChange={(event) => setFileQuery(event.target.value)}
              />
              <div className="package-files">
                {matchingFiles.length ? (
                  matchingFiles.map((f) => (
                    <div className="package-file" key={f.path}>
                      {f.document ? (
                        <FileText size={15} />
                      ) : (
                        <FileCode2 size={15} />
                      )}
                      {f.document ? (
                        <button onClick={() => changeFile(f.path)}>
                          {f.path}
                        </button>
                      ) : (
                        <a
                          target="_blank"
                          rel="noreferrer"
                          href={`${repo}/blob/main/${variant.source.replace(/SKILL\.md$/, "")}${f.path}`}
                        >
                          {f.path}
                          <ArrowUpRight size={12} />
                        </a>
                      )}
                      <span>
                        {f.bytes < 1024
                          ? `${f.bytes} B`
                          : `${Math.ceil(f.bytes / 1024)} KB`}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="muted">No files match your search.</p>
                )}
              </div>
            </section>
          )}
          <div className="reader-panel" ref={readerRef}>
            <div className="reader-toolbar">
              <span>
                <FileText size={15} /> {file}
              </span>
              <div>
                <button
                  className={!raw ? "active" : ""}
                  onClick={() => setRaw(false)}
                  aria-pressed={!raw}
                >
                  Guide
                </button>
                <button
                  className={raw ? "active" : ""}
                  onClick={() => setRaw(true)}
                  aria-pressed={raw}
                >
                  Source
                </button>
                {document.data && (
                  <CopyButton text={document.data.raw} label="Copy skill" />
                )}
              </div>
            </div>
            {detail.error || document.error ? (
              <div className="empty-state" role="alert">
                <h2>We couldn’t load this guide.</h2>
                <p>{detail.error || document.error}</p>
                <button
                  className="secondary-button"
                  onClick={() => {
                    detail.retry();
                    document.retry();
                  }}
                >
                  Try again
                </button>
              </div>
            ) : document.data && variant ? (
              raw ? (
                <pre className="raw-source">
                  <code>{document.data.raw}</code>
                </pre>
              ) : (
                <Suspense
                  fallback={
                    <div className="reader-loading" role="status">
                      Preparing the reader…
                    </div>
                  }
                >
                  <Reader
                    document={document.data}
                    variant={variant}
                    currentFile={file}
                    navigateFile={changeFile}
                  />
                </Suspense>
              )
            ) : (
              <div className="reader-loading" role="status">
                <span className="loading-dot" /> Opening the guide…
              </div>
            )}
          </div>
          <div className="reader-footnote">
            <ShieldCheck size={16} />
            <p>
              Skills are instructions your agent may follow. Read the guide and
              package scripts before installing; upstream terms and licenses
              apply.
            </p>
          </div>
          <div className="related-skills">
            <div className="related-heading">
              <h2>More in {category.label}</h2>
              <Link href={`/library?category=${skill.category}#directory`}>
                Explore folder <ArrowRight size={14} />
              </Link>
            </div>
            <div className="skill-grid">
              {data.skills
                .filter((s) => s.category === skill.category && s.name !== name)
                .slice(0, 3)
                .map((s) => (
                  <SkillCard key={s.name} skill={s} list={false} />
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Install() {
  const [runtime, setRuntime] = useState("Claude");
  const [platform, setPlatform] = useState("Windows");
  useEffect(() => {
    document.title = "How to install — Prats Skill Atlas";
  }, []);
  const manifest = JSON.stringify(
    { schemaVersion: 1, targets: [runtime], skills: ["solo-build"] },
    null,
    2,
  );
  const command =
    platform === "Windows"
      ? `git clone ${repo}.git\ncd prats-skill-atlas\n@'\n${manifest}\n'@ | Set-Content -Encoding utf8 skill-selection.json\n.\\install.ps1 -Manifest .\\skill-selection.json`
      : `git clone ${repo}.git\ncd prats-skill-atlas\ncat > skill-selection.json <<'JSON'\n${manifest}\nJSON\nbash install.sh selection skill-selection.json`;
  return (
    <div className="install-page">
      <div className="page-intro">
        <span className="eyebrow">FROM THE LIBRARY TO YOUR WORKFLOW</span>
        <h1>
          Start small.
          <br />
          <em>Make it useful.</em>
        </h1>
        <p>
          Choose a skill that fits your work, read its guide, then install it
          for your agent.
        </p>
      </div>
      <div className="install-layout">
        <div className="install-steps">
          <div>
            <span className="step-number">01</span>
            <h2>Find your starting point</h2>
            <p>
              Browse the collection by task or folder. Check runtime
              availability and read the instructions and package files.
            </p>
            <Link className="text-action" href="/library">
              Explore the library <ArrowRight size={14} />
            </Link>
          </div>
          <div>
            <span className="step-number">02</span>
            <h2>Install only what you need</h2>
            <p>
              The example installs{" "}
              <Link href="/skill/solo-build">solo-build</Link>, a practical
              engineering workflow. Replace its name with your chosen skill.
              Existing unrelated skills are kept.
            </p>
          </div>
          <div>
            <span className="step-number">03</span>
            <h2>Use it intentionally</h2>
            <p>
              Ask your agent to use the installed skill for a relevant task.
              Start a new agent session if the skill does not appear
              immediately.
            </p>
            <p className="muted">
              Prefer a guided selection? Give your agent the repository and ask
              it to follow ONBOARDING.md.
            </p>
          </div>
        </div>
        <div className="install-command">
          <span className="eyebrow">SELECT YOUR SETUP</span>
          <div className="setup-selectors">
            <label>
              Agent
              <select
                value={runtime}
                onChange={(event) => setRuntime(event.target.value)}
              >
                {data.runtimes.map((r) => (
                  <option key={r.name}>{r.name}</option>
                ))}
              </select>
            </label>
            <label>
              Platform
              <select
                value={platform}
                onChange={(event) => setPlatform(event.target.value)}
              >
                <option>Windows</option>
                <option>macOS / Linux</option>
              </select>
            </label>
          </div>
          <div className="code-heading">
            <span>
              <Terminal size={15} />{" "}
              {platform === "Windows" ? "PowerShell" : "Terminal"}
            </span>
            <CopyButton text={command} label="Copy commands" />
          </div>
          <pre>
            <code>{command}</code>
          </pre>
          <p>
            Review the installer and the selected package before running the
            commands. The website never installs anything automatically.
          </p>
          <a
            className="text-action"
            href={`${repo}#first-time-setup`}
            target="_blank"
            rel="noreferrer"
          >
            Read the repository guide <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}

function NotFound() {
  return (
    <div className="not-found">
      <FolderOpen size={42} />
      <span className="eyebrow">A LITTLE OFF THE MAP</span>
      <h1>We couldn’t find that page.</h1>
      <p>The collection is still here. Let’s find what you need.</p>
      <Link href="/library" className="primary-button">
        Back to the library <ArrowRight size={16} />
      </Link>
    </div>
  );
}

export function ScrollManager() {
  const location = usePageLocation();
  const previous = useRef(location.pathname);
  useEffect(() => {
    if (previous.current !== location.pathname) window.scrollTo({ top: 0 });
    previous.current = location.pathname;
    if (location.hash && !location.pathname.startsWith("/skill/"))
      requestAnimationFrame(() =>
        document.getElementById(location.hash.slice(1))?.scrollIntoView(),
      );
  }, [location]);
  return null;
}
