"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  BookOpen,
  Boxes,
  Check,
  Code2,
  Command,
  FileText,
  FolderOpen,
  Layers3,
  Orbit,
  Pause,
  Play,
  Search,
  ShieldCheck,
  Terminal,
  Zap,
} from "lucide-react";
import data from "./generated/catalog.json";
import { FlowShader } from "./FlowShader";
import { SkillDisc } from "./SkillDisc";

const runtimeIcons = [Asterisk, Code2, Boxes];
const picks = [
  {
    label: "Build",
    name: "solo-build",
    caption:
      "A thoughtful workflow for getting from idea to verified behavior.",
  },
  {
    label: "Design",
    name: "frontend-design-fidelity",
    caption: "Carry a visual idea through the details that make it work.",
  },
  {
    label: "Explore",
    name: "firecrawl-search",
    caption: "Find useful sources when the next step starts with a question.",
  },
];

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Lower sections rise once as they enter view. Server HTML stays visible;
// only content that starts below the fold is held back after mount.
function useReveal(root: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const element = root.current;
    if (!element || reducedMotion() || !("IntersectionObserver" in window))
      return;
    const items = [
      ...element.querySelectorAll<HTMLElement>("[data-reveal]"),
    ].filter((item) => item.getBoundingClientRect().top > window.innerHeight);
    items.forEach((item) => item.classList.add("reveal-pending"));
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.remove("reveal-pending");
          observer.unobserve(entry.target);
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    items.forEach((item) => observer.observe(item));
    const onFocus = (event: FocusEvent) =>
      (event.target as HTMLElement)
        .closest(".reveal-pending")
        ?.classList.remove("reveal-pending");
    element.addEventListener("focusin", onFocus);
    return () => {
      observer.disconnect();
      element.removeEventListener("focusin", onFocus);
      items.forEach((item) => item.classList.remove("reveal-pending"));
    };
  }, [root]);
}

// Real skills from one folder, spread across the stream (every nth skill so
// the cards are varied rather than alphabetical neighbours).
function streamSkills(category: string, lead: string) {
  const all = data.skills.filter((skill) => skill.category === category);
  const step = Math.max(1, Math.floor(all.length / 6));
  const chosen = all.filter((_, index) => index % step === 0).slice(0, 6);
  const first = data.skills.find((skill) => skill.name === lead);
  return first
    ? [first, ...chosen.filter((skill) => skill.name !== lead)].slice(0, 6)
    : chosen;
}

// The hero object: a floating glass library beams its skills down as a
// continuous stream of real, clickable cards. Hover or focus holds the stream.
function SkillBeam() {
  const [stream, setStream] = useState(0);
  const pick = picks[stream];
  const lead = data.skills.find((skill) => skill.name === pick.name);
  const category = lead?.category || "agent-workflows";
  const label = data.categories.find((entry) => entry.id === category)?.label;
  const skills = streamSkills(category, pick.name);
  return (
    <div className="beam-stage">
      <div className="beam-source" aria-hidden="true">
        <span className="source-back" />
        <span className="source-front">
          <FolderOpen size={30} strokeWidth={1.3} />
        </span>
        <span className="source-lights">
          {Array.from({ length: 9 }, (_, index) => (
            <i key={index} style={{ "--i": index } as CSSProperties} />
          ))}
        </span>
      </div>
      <span className="beam-light" aria-hidden="true" />
      <ul className="beam-cards" key={stream} aria-label={`${label} skills`}>
        {skills.map((skill, index) => (
          <li key={skill.name} style={{ "--i": index } as CSSProperties}>
            <Link href={`/skill/${skill.name}`} prefetch={false}>
              <SkillDisc name={skill.name} size={42} />
              <span>
                <small>{label}</small>
                <strong>{skill.name}</strong>
              </span>
              <em>{skill.readingMinutes} min</em>
            </Link>
          </li>
        ))}
      </ul>
      <div className="pick-switch" role="group" aria-label="Choose a stream">
        {picks.map((item, index) => (
          <button
            key={item.label}
            type="button"
            aria-pressed={stream === index}
            onClick={() => setStream(index)}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// Two rows of real skills drifting in opposite directions.
function SkillMarquee() {
  const rows = [0, 1].map((row) =>
    data.skills.filter((_, index) => index % 23 === row * 11).slice(0, 14),
  );
  return (
    <div className="skill-marquee" aria-label="A sample of the collection">
      {rows.map((row, index) => (
        <div className={`marquee-row row-${index}`} key={index}>
          <div className="marquee-track">
            {[...row, ...row].map((skill, position) => (
              <Link
                key={`${skill.name}-${position}`}
                href={`/skill/${skill.name}`}
                prefetch={false}
                className="marquee-chip"
                tabIndex={position >= row.length ? -1 : undefined}
                aria-hidden={position >= row.length ? true : undefined}
              >
                <SkillDisc name={skill.name} size={28} />
                {skill.name}
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

const agentNotes: Record<string, string> = {
  Claude: "generated from shared source",
  Codex: "generated from shared source",
  Agents: "shared source",
};
const sampleSkills = [
  "solo-build",
  "frontend-design-fidelity",
  "firecrawl-search",
  "code-review",
  "tdd",
  "seo-audit",
].filter((name) => data.skills.some((skill) => skill.name === name));
// Node centres in the 800×440 diagram, and curved routes from the core.
const nodes = [
  { x: 130, y: 96, path: "M400 352C400 250 130 260 130 96" },
  { x: 400, y: 70, path: "M400 352C400 260 400 170 400 70" },
  { x: 670, y: 96, path: "M400 352C400 250 670 260 670 96" },
];

// One skill, every agent: sending lights the routes and lands the same skill
// on each runtime, linking to that runtime's own version of the guide.
function Constellation() {
  const [choice, setChoice] = useState(sampleSkills[0]);
  const [run, setRun] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  const send = () => {
    if (timer.current) clearTimeout(timer.current);
    setRun((count) => count + 1);
    if (reducedMotion()) {
      setStatus("done");
      return;
    }
    setStatus("sending");
    timer.current = setTimeout(() => setStatus("done"), 950);
  };
  const pickSkill = (name: string) => {
    if (timer.current) clearTimeout(timer.current);
    setChoice(name);
    setStatus("idle");
  };
  return (
    <div className="constellation" data-status={status}>
      <div className="constellation-art">
        <svg viewBox="0 0 800 440" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="route-glow" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0" stopColor="#1f4cc8" />
              <stop offset="1" stopColor="#7fa1ff" />
            </linearGradient>
          </defs>
          {nodes.map((node) => (
            <path key={node.path} className="route" d={node.path} />
          ))}
          {nodes.map((node) => (
            <path
              key={`${node.path}-${run}`}
              className="route-pulse"
              d={node.path}
              pathLength={1000}
              stroke="url(#route-glow)"
            />
          ))}
        </svg>
        <div className="constellation-core">
          <span className="core-orb" aria-hidden="true">
            <Command size={26} strokeWidth={1.5} />
          </span>
          <strong>The library</strong>
          <small>One skill set</small>
        </div>
        {data.runtimes.map((runtime, index) => {
          const Icon = runtimeIcons[index] || Boxes;
          const node = nodes[index];
          return (
            <Link
              key={runtime.name}
              className="agent-node"
              style={
                {
                  "--x": `${(node.x / 800) * 100}%`,
                  "--y": `${(node.y / 440) * 100}%`,
                } as CSSProperties
              }
              href={`/skill/${choice}?runtime=${runtime.name}`}
              prefetch={false}
            >
              <span className="agent-icon">
                <Icon size={20} strokeWidth={1.6} />
              </span>
              <strong>{runtime.name}</strong>
              <small className="agent-path">{agentNotes[runtime.name]}</small>
              <small className="agent-landed">
                <Check size={12} /> {choice}
              </small>
            </Link>
          );
        })}
      </div>
      <div className="constellation-controls">
        <div className="skill-chips" role="group" aria-label="Choose a skill">
          {sampleSkills.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={choice === name}
              onClick={() => pickSkill(name)}
            >
              {name}
            </button>
          ))}
        </div>
        <button type="button" className="primary-button" onClick={send}>
          <Zap size={16} /> Trace to every agent
        </button>
        <p className="constellation-status" role="status">
          {status === "done"
            ? `${choice} has a version for Claude, Codex and Agents. Open a node to read it.`
            : status === "sending"
              ? `Tracing ${choice}…`
              : "Every skill is packaged for all three agents."}
        </p>
      </div>
    </div>
  );
}

function FeatureArtwork({ kind }: { kind: "build" | "design" | "research" }) {
  if (kind === "build")
    return (
      <div className="feature-art art-build" aria-hidden="true">
        <span className="art-rings" />
        <div className="check-capsule">
          <span style={{ "--i": 0 } as CSSProperties}>
            <Check size={13} /> Define the behavior
          </span>
          <span style={{ "--i": 1 } as CSSProperties}>
            <Check size={13} /> Build with intention
          </span>
          <span style={{ "--i": 2 } as CSSProperties}>
            <Terminal size={13} /> Verify what works
          </span>
        </div>
      </div>
    );
  if (kind === "design")
    return (
      <div className="feature-art art-design" aria-hidden="true">
        <span className="art-rings" />
        <div className="design-pebble pebble-rear" />
        <div className="design-pebble pebble-main">
          <span className="design-serif">
            Made with <em>intention.</em>
          </span>
          <div className="design-swatches">
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
        <span className="art-medallion">
          <Layers3 size={22} />
        </span>
      </div>
    );
  return (
    <div className="feature-art art-research" aria-hidden="true">
      <span className="art-rings" />
      <div className="research-pill">
        <Search size={15} />
        <span className="query-ticker">
          <span>Which sources back this claim?</span>
          <span>Map the market for my idea</span>
          <span>Audit this page for search</span>
          <span>Which sources back this claim?</span>
        </span>
      </div>
      <div className="source-bits">
        <i>
          <FileText size={12} /> Sources
        </i>
        <i>
          <Check size={12} /> Context
        </i>
      </div>
    </div>
  );
}

export function Landing() {
  const root = useRef<HTMLDivElement>(null);
  const [charge, setCharge] = useState(0);
  const [paused, setPaused] = useState(false);
  useReveal(root);
  const features = [
    {
      kind: "build" as const,
      title: "Build with a plan.",
      description:
        "Practical workflows for implementing, reviewing, and testing the things you make.",
      category: "agent-workflows",
      link: "Explore building skills",
    },
    {
      kind: "design" as const,
      title: "Care for the details.",
      description:
        "Interfaces, typography, motion, and the small decisions that make a product feel considered.",
      category: "design",
      link: "Explore design skills",
    },
    {
      kind: "research" as const,
      title: "Follow your curiosity.",
      description:
        "Research, source discovery, and tools for turning a broad question into a useful next step.",
      category: "research-data",
      link: "Explore research skills",
    },
  ];
  const folders = [
    "agent-workflows",
    "design",
    "frontend",
    "backend",
    "testing",
    "research-data",
  ].map((id) => data.categories.find((entry) => entry.id === id)!);
  const steps = [
    {
      icon: Search,
      title: "Find your skill",
      body: "Start with a task, a folder, or a little curiosity. There’s no need to install the whole collection.",
    },
    {
      icon: BookOpen,
      title: "Get to know it",
      body: "Read the full guide. Explore the supporting files. Check the version packaged for your agent.",
    },
    {
      icon: Terminal,
      title: "Make it yours",
      body: "Install the few skills you need, then ask your agent to use them for a real task.",
    },
  ];
  return (
    <div className={`landing ${paused ? "motion-paused" : ""}`} ref={root}>
      <button
        type="button"
        className="motion-toggle"
        aria-pressed={paused}
        onClick={() => setPaused((value) => !value)}
      >
        {paused ? <Play size={14} /> : <Pause size={14} />}
        {paused ? "Play motion" : "Pause motion"}
      </button>
      <section
        className="landing-hero"
        aria-labelledby="landing-title"
        data-charge={charge > 0.75 ? "full" : charge > 0 ? "warm" : "rest"}
      >
        <div className="sky-field">
          <FlowShader
            className="sky-shader"
            colors={["#eef3fd", "#c1d3fe", "#9fb6fb", "#ffffff"]}
            energy={charge}
            paused={paused}
          />
          <span className="sky-light" aria-hidden="true" />
          <svg
            className="hero-flows"
            viewBox="0 0 1200 600"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <path d="M-20 470C220 380 360 520 600 430S980 300 1220 380" />
            <path d="M-20 300C200 240 400 360 610 300S1000 180 1220 240" />
            <path d="M-20 130C260 70 420 190 640 140S1010 40 1220 90" />
          </svg>
          <div className="hero-copy">
            <span className="personal-pill">Prats’ personal toolkit</span>
            <h1 id="landing-title">
              My library of <em>agent skills.</em>
            </h1>
            <p className="hero-lead">
              {data.skillCount} reusable guides for Claude, Codex, and shared
              agents. Browse by task, read the instructions, and install the
              skills that fit your work.
            </p>
            <div className="hero-actions">
              <Link
                href="/library"
                className="primary-button"
                onPointerEnter={() => setCharge(0.5)}
                onPointerLeave={() => setCharge(0)}
                onFocus={() => setCharge(0.5)}
                onBlur={() => setCharge(0)}
                onPointerDown={() => setCharge(1)}
              >
                Explore the library <ArrowRight size={16} />
              </Link>
              <Link href="/glossary" className="secondary-button">
                Browse A–Z <BookOpen size={15} />
              </Link>
            </div>
            <p className="hero-signature">
              {data.categories.length} folders, from planning and code review to
              design and research.
            </p>
          </div>
          <SkillBeam />
        </div>
        <div className="horizon" aria-hidden="true" />
      </section>

      <section
        className="orbit-section"
        aria-labelledby="orbit-title"
        data-reveal
      >
        <div className="orbit-copy">
          <h2 id="orbit-title">
            Every agent, <em>the same library.</em>
          </h2>
          <p>
            Claude, Codex and shared Agents each carry the whole collection,
            each with instructions written for that agent. Pick a skill and
            trace it to all three.
          </p>
        </div>
        <Constellation />
      </section>

      <section
        className="landing-section ways-section"
        aria-labelledby="ways-title"
      >
        <div className="section-heading" data-reveal>
          <h2 id="ways-title">
            Find a skill for <em>your next task.</em>
          </h2>
          <p>
            A collection for the whole process, from the first question to the
            final detail.
          </p>
        </div>
        <div className="feature-triptych" data-reveal>
          {features.map((feature, index) => (
            <Link
              key={feature.kind}
              href={`/library?category=${feature.category}`}
              className={`feature-card feature-${feature.kind}`}
            >
              <FeatureArtwork kind={feature.kind} />
              <div className="feature-card-copy">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <span className="feature-link">
                  {feature.link} <ArrowUpRight size={15} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section
        className="collection-section landing-section"
        aria-labelledby="collection-title"
        data-reveal
      >
        <div className="collection-copy">
          <h2 id="collection-title">
            The full guide. <em>All the supporting files.</em>
          </h2>
          <p>
            Big collections should still feel simple. Every skill lives in a
            folder, with its purpose, full instructions, references, and runtime
            versions kept together.
          </p>
          <ul>
            <li>
              <FolderOpen size={16} /> Categories and subfolders that make sense
            </li>
            <li>
              <FileText size={16} /> Complete guides, with the details intact
            </li>
            <li>
              <Search size={16} /> Search by the thing you want to do
            </li>
          </ul>
        </div>
        <div className="folder-tray">
          <div className="folder-preview">
            <div className="folder-preview-title">
              <span className="raised-mini">
                <FolderOpen size={20} />
              </span>
              <div>
                <strong>Browse the folders</strong>
                <span>
                  {data.skillCount} skills, organized by the work they do.
                </span>
              </div>
            </div>
            {folders.map((folder) => (
              <Link
                key={folder.id}
                href={`/library?category=${folder.id}`}
                className="folder-preview-row"
              >
                <span className="folder-preview-icon">
                  <FolderOpen size={17} />
                </span>
                <strong>{folder.label}</strong>
                <span>{folder.count} skills</span>
                <ArrowUpRight size={14} />
              </Link>
            ))}
            <Link className="all-folders-link" href="/library">
              Explore all {data.categories.length} folders{" "}
              <ArrowRight size={14} />
            </Link>
          </div>
          <span className="floating-folder-label">
            <ShieldCheck size={15} /> Read it before you run it.
          </span>
        </div>
      </section>
      <SkillMarquee />

      <section
        className="lab-invitation landing-section"
        aria-labelledby="lab-title"
        data-reveal
      >
        <div className="lab-preview" aria-hidden="true">
          <span />
          <span />
          <span />
          <Orbit size={48} strokeWidth={0.8} />
        </div>
        <div>
          <span className="eyebrow">A small experiment in discovery</span>
          <h2 id="lab-title">
            Take the <em>scenic route.</em>
          </h2>
          <p>
            The same skills, seen from another angle. Rotate a little world of
            capabilities and see where you land.
          </p>
          <Link href="/experimental" className="text-action">
            Enter the 3D world <ArrowUpRight size={15} />
            <span className="lab-label">Experimental</span>
          </Link>
        </div>
      </section>

      <section
        className="getting-started landing-section"
        aria-labelledby="start-title"
        data-reveal
      >
        <div className="section-heading">
          <h2 id="start-title">
            From “that’s useful” <em>to part of your workflow.</em>
          </h2>
        </div>
        <div className="steps-track">
          <svg
            className="steps-wave"
            viewBox="0 0 1000 140"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <path d="M40 96C200 10 320 10 500 70S800 136 960 44" />
            <path
              className="wave-comet"
              d="M40 96C200 10 320 10 500 70S800 136 960 44"
              pathLength={1000}
            />
          </svg>
          <ol className="getting-started-grid">
            {steps.map((step, index) => (
              <li className="start-step" key={step.title}>
                <span className="start-icon">
                  <step.icon size={23} strokeWidth={1.4} />
                </span>
                <span className="step-overline">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
        <Link href="/install" className="secondary-button">
          The installation guide <ArrowRight size={16} />
        </Link>
      </section>

      <section
        className="closing-envelope"
        aria-labelledby="closing-title"
        data-reveal
      >
        <div className="envelope">
          <span className="envelope-glow" aria-hidden="true" />
          <span className="envelope-back" aria-hidden="true" />
          <div className="envelope-card">
            <h2 id="closing-title">
              Choose a skill. <em>Build something with it.</em>
            </h2>
            <Link href="/library" className="primary-button pearl">
              Open the skill library <ArrowRight size={16} />
            </Link>
          </div>
          <svg
            className="envelope-front"
            viewBox="0 0 600 260"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 26C0 10 14 0 30 8L262 128Q300 148 338 128L570 8C586 0 600 10 600 26V232Q600 260 572 260H28Q0 260 0 232Z" />
          </svg>
        </div>
        <p className="closing-note">
          {data.skillCount} skills. Plenty of places to begin.
        </p>
      </section>
    </div>
  );
}
