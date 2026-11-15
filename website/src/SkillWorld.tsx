"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Compass,
  FolderOpen,
  Minus,
  Move,
  Orbit,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import data from "./generated/catalog.json";
import { SkillDisc } from "./SkillDisc";
import { useCatalogFilters } from "./lib/navigation";
import { filterSkills } from "../scripts/catalog.mjs";
import {
  clampZoom,
  elevatedArc,
  hitTest,
  projectPoint,
  spherePoint,
  type ProjectedPoint,
  type WorldPose,
} from "../scripts/world-math.mjs";
import "./world.css";

type Skill = (typeof data.skills)[number];
type Dot = ProjectedPoint & { name: string; match: boolean };
const positions = data.skills.map((skill, i) => ({
  ...spherePoint(i, data.skills.length),
  name: skill.name,
  category: skill.category,
}));
const home: WorldPose = { yaw: -0.4, pitch: 0.18, zoom: 1 };

function WorldCanvas({
  matches,
  selected,
  select,
}: {
  matches: Set<string>;
  selected?: string;
  select: (name: string) => void;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const pose = useRef<WorldPose>({ ...home });
  const aim = useRef<{ yaw: number; pitch: number } | null>(null);
  const momentum = useRef({ yaw: 0, pitch: 0 });
  const redraw = useRef<() => void>(() => {});
  const [spinning, setSpinning] = useState(false);
  const [available, setAvailable] = useState(true);
  const [zoomLabel, setZoomLabel] = useState(100);

  useEffect(() => {
    const chosen = positions.find((point) => point.name === selected);
    if (!chosen) return;
    aim.current = {
      yaw: Math.atan2(-chosen.x, chosen.z),
      pitch: Math.atan2(chosen.y, Math.hypot(chosen.x, chosen.z)),
    };
    momentum.current = { yaw: 0, pitch: 0 };
    redraw.current();
  }, [selected]);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) {
      setAvailable(false);
      return;
    }
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 1,
      height = 1,
      frame = 0,
      visible = true,
      last = 0;
    let hover = "";
    let dots: Dot[] = [];
    let drag: {
      id: number;
      x: number;
      y: number;
      startX: number;
      startY: number;
      moved: boolean;
    } | null = null;
    const chosen = positions.find((point) => point.name === selected);
    // Connections show shared folder membership, not inferred dependencies.
    const related = chosen
      ? positions
          .filter(
            (p) => p.name !== chosen.name && p.category === chosen.category,
          )
          .sort(
            (a, b) =>
              b.x * chosen.x +
              b.y * chosen.y +
              b.z * chosen.z -
              (a.x * chosen.x + a.y * chosen.y + a.z * chosen.z),
          )
          .slice(0, 3)
      : [];
    const draw = () => {
      context.clearRect(0, 0, width, height);
      const radius =
        (Math.min(width * 0.36, height * 0.34) *
          clampZoom(pose.current.zoom) *
          3.2) /
        Math.sqrt(3.2 ** 2 - 1);
      const cx = width / 2,
        cy = height / 2;
      const material = context.createRadialGradient(
        cx - radius * 0.38,
        cy - radius * 0.4,
        radius * 0.05,
        cx,
        cy,
        radius,
      );
      material.addColorStop(0, "#ffffff");
      material.addColorStop(0.5, "#f8fcff");
      material.addColorStop(0.85, "#e4effc");
      material.addColorStop(1, "#b5d0f0");
      context.beginPath();
      context.arc(cx, cy, radius, 0, Math.PI * 2);
      context.fillStyle = material;
      context.shadowColor = "rgba(64,110,176,.15)";
      context.shadowBlur = 28;
      context.shadowOffsetY = 14;
      context.fill();
      context.shadowBlur = 0;
      context.shadowOffsetY = 0;
      context.lineWidth = 1.4;
      context.strokeStyle = "rgba(255,255,255,.9)";
      context.stroke();
      if (chosen && matches.has(chosen.name)) {
        for (const neighbor of related) {
          if (!matches.has(neighbor.name)) continue;
          context.beginPath();
          let previousVisible = false;
          for (const point of elevatedArc(chosen, neighbor)) {
            const p = projectPoint(point, pose.current, width, height);
            const front = p.depth > 0.31;
            if (front && previousVisible) context.lineTo(p.x, p.y);
            else context.moveTo(p.x, p.y);
            previousVisible = front;
          }
          context.strokeStyle = "rgba(56,112,202,.43)";
          context.lineWidth = 0.8;
          context.stroke();
        }
      }
      dots = positions
        .map((point) => ({
          ...projectPoint(point, pose.current, width, height),
          name: point.name,
          match: matches.has(point.name),
        }))
        .sort((a, b) => a.depth - b.depth);
      for (const dot of dots) {
        if (dot.depth <= 1 / 3.2) continue;
        const active = dot.name === selected || dot.name === hover;
        const radius = (active ? 6 : dot.match ? 2.5 : 1.5) * dot.scale;
        context.globalAlpha =
          dot.match || active ? 0.45 + (dot.depth + 1) * 0.275 : 0.14;
        context.beginPath();
        context.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
        const face = context.createRadialGradient(
          dot.x - radius * 0.35,
          dot.y - radius * 0.4,
          0,
          dot.x,
          dot.y,
          radius,
        );
        face.addColorStop(0, active ? "#ffffff" : "#a8cdf5");
        face.addColorStop(0.4, active ? "#89baff" : "#6699d6");
        face.addColorStop(1, active ? "#215fc7" : "#3e75b8");
        context.fillStyle = face;
        context.fill();
        if (active) {
          context.strokeStyle = "#ffffff";
          context.lineWidth = 1.5;
          context.stroke();
          context.beginPath();
          context.arc(dot.x, dot.y, radius + 5, 0, Math.PI * 2);
          context.strokeStyle = "rgba(51, 106, 203, .35)";
          context.lineWidth = 1;
          context.stroke();
        }
      }
      context.globalAlpha = 1;
      const labels = dots
        .filter((dot) => dot.match && dot.depth > 0.62)
        .sort((a, b) => b.depth - a.depth);
      const drawn: { x: number; y: number; width: number }[] = [];
      // A few front-facing names keep the globe readable; every dot remains selectable.
      const priority = dots.find((dot) => dot.name === (hover || selected));
      for (const dot of [
        ...(priority && priority.depth > 1 / 3.2 ? [priority] : []),
        ...labels,
      ]) {
        const active = dot.name === (hover || selected);
        const text =
          dot.name.length > 27 ? `${dot.name.slice(0, 25)}…` : dot.name;
        context.font = `${active ? 600 : 500} 12px system-ui, sans-serif`;
        const boxWidth = context.measureText(text).width + 20;
        const x = Math.max(8, Math.min(width - boxWidth - 8, dot.x + 13));
        const y = dot.y - 13;
        if (
          drawn.length >= 4 ||
          drawn.some(
            (p) =>
              Math.abs(y - p.y) < 32 &&
              x < p.x + p.width + 8 &&
              x + boxWidth > p.x - 8,
          )
        )
          continue;
        context.fillStyle = active ? "#235cb6" : "rgba(255,255,255,.92)";
        context.beginPath();
        context.roundRect(x, y, boxWidth, 26, 9);
        context.fill();
        context.fillStyle = active ? "#ffffff" : "#345179";
        context.fillText(text, x + 10, y + 17);
        drawn.push({ x, y, width: boxWidth });
      }
      element.dataset.yaw = pose.current.yaw.toFixed(3);
      element.dataset.zoom = pose.current.zoom.toFixed(2);
      element.dataset.ready = "true";
    };
    const render = (now: number) => {
      frame = 0;
      if (document.hidden || !visible) return;
      if (aim.current) {
        const yawDelta = Math.atan2(
          Math.sin(aim.current.yaw - pose.current.yaw),
          Math.cos(aim.current.yaw - pose.current.yaw),
        );
        const pitchDelta = aim.current.pitch - pose.current.pitch;
        const ease = still.matches ? 1 : 0.16;
        pose.current.yaw += yawDelta * ease;
        pose.current.pitch += pitchDelta * ease;
        if (Math.abs(yawDelta) + Math.abs(pitchDelta) < 0.001 || still.matches)
          aim.current = null;
      } else if (!drag && !still.matches && !spinning) {
        pose.current.yaw += momentum.current.yaw;
        pose.current.pitch = Math.max(
          -Math.PI / 2,
          Math.min(Math.PI / 2, pose.current.pitch + momentum.current.pitch),
        );
        momentum.current.yaw *= 0.9;
        momentum.current.pitch *= 0.9;
      }
      if (spinning && !still.matches && !drag && !aim.current)
        pose.current.yaw += Math.min(50, now - (last || now)) * 0.00012;
      last = now;
      draw();
      if (
        aim.current ||
        (!still.matches &&
          (spinning ||
            Math.abs(momentum.current.yaw) + Math.abs(momentum.current.pitch) >
              0.0001))
      )
        frame = requestAnimationFrame(render);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };
    redraw.current = schedule;
    const resize = () => {
      width = element.clientWidth;
      height = element.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      element.width = Math.max(1, Math.round(width * ratio));
      element.height = Math.max(1, Math.round(height * ratio));
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
      schedule();
    };
    const coordinate = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };
    const down = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0) return;
      element.focus({ preventScroll: true });
      aim.current = null;
      momentum.current = { yaw: 0, pitch: 0 };
      element.setPointerCapture(event.pointerId);
      drag = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        startX: event.clientX,
        startY: event.clientY,
        moved: false,
      };
      element.dataset.dragging = "true";
    };
    const move = (event: PointerEvent) => {
      if (drag?.id === event.pointerId) {
        const moved =
          Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) >
          5;
        if (moved || drag.moved) {
          momentum.current = {
            yaw: (event.clientX - drag.x) * 0.0015,
            pitch: (event.clientY - drag.y) * 0.0015,
          };
          pose.current.yaw += (event.clientX - drag.x) * 0.006;
          pose.current.pitch = Math.max(
            -Math.PI / 2,
            Math.min(
              Math.PI / 2,
              pose.current.pitch + (event.clientY - drag.y) * 0.006,
            ),
          );
          drag.moved = true;
        }
        drag.x = event.clientX;
        drag.y = event.clientY;
      } else {
        const p = coordinate(event);
        hover =
          hitTest(
            dots.filter((dot) => dot.match),
            p.x,
            p.y,
          )?.name || "";
      }
      schedule();
    };
    const up = (event: PointerEvent) => {
      if (drag?.id !== event.pointerId) return;
      if (!drag.moved && event.type === "pointerup") {
        const p = coordinate(event);
        const dot = hitTest(
          dots.filter((entry) => entry.match),
          p.x,
          p.y,
        );
        if (dot) select(dot.name);
      }
      drag = null;
      element.dataset.dragging = "false";
      if (element.hasPointerCapture(event.pointerId))
        element.releasePointerCapture(event.pointerId);
      schedule();
    };
    const leave = () => {
      hover = "";
      schedule();
    };
    const wheel = (event: WheelEvent) => {
      // Page scroll works until the scene is focused. Native browser zoom remains available.
      if (document.activeElement !== element || event.ctrlKey || event.metaKey)
        return;
      event.preventDefault();
      pose.current.zoom = clampZoom(pose.current.zoom - event.deltaY * 0.001);
      setZoomLabel(Math.round(pose.current.zoom * 100));
      schedule();
    };
    const visibility = () => {
      last = 0;
      if (!document.hidden) schedule();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      last = 0;
      if (visible) schedule();
    });
    intersection.observe(element);
    element.addEventListener("pointerdown", down);
    element.addEventListener("pointermove", move);
    element.addEventListener("pointerup", up);
    element.addEventListener("pointercancel", up);
    element.addEventListener("lostpointercapture", up);
    element.addEventListener("pointerleave", leave);
    element.addEventListener("wheel", wheel, { passive: false });
    document.addEventListener("visibilitychange", visibility);
    still.addEventListener("change", schedule);
    resize();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      intersection.disconnect();
      element.removeEventListener("pointerdown", down);
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerup", up);
      element.removeEventListener("pointercancel", up);
      element.removeEventListener("lostpointercapture", up);
      element.removeEventListener("pointerleave", leave);
      element.removeEventListener("wheel", wheel);
      document.removeEventListener("visibilitychange", visibility);
      still.removeEventListener("change", schedule);
      redraw.current = () => {};
    };
  }, [matches, selected, select, spinning]);

  const zoom = (amount: number) => {
    pose.current.zoom = clampZoom(pose.current.zoom + amount);
    setZoomLabel(Math.round(pose.current.zoom * 100));
    redraw.current();
  };
  const reset = () => {
    pose.current = { ...home };
    aim.current = null;
    momentum.current = { yaw: 0, pitch: 0 };
    setZoomLabel(100);
    setSpinning(false);
    redraw.current();
  };
  return (
    <div className="world-stage">
      <div className="world-stage-top">
        <span>The skill world</span>
        <span>
          {matches.size} / {data.skillCount} skills
        </span>
      </div>
      <canvas
        ref={canvas}
        className="world-canvas"
        tabIndex={0}
        role="application"
        aria-label="Interactive 3D skill world"
        aria-describedby="world-instructions"
        onKeyDown={(event) => {
          if (
            ![
              "ArrowLeft",
              "ArrowRight",
              "ArrowUp",
              "ArrowDown",
              "+",
              "=",
              "-",
              "Home",
            ].includes(event.key)
          )
            return;
          event.preventDefault();
          aim.current = null;
          momentum.current = { yaw: 0, pitch: 0 };
          if (event.key === "Home") reset();
          else if (event.key === "+" || event.key === "=") zoom(0.1);
          else if (event.key === "-") zoom(-0.1);
          else {
            if (event.key === "ArrowLeft") pose.current.yaw -= 0.12;
            if (event.key === "ArrowRight") pose.current.yaw += 0.12;
            if (event.key === "ArrowUp")
              pose.current.pitch = Math.max(
                -Math.PI / 2,
                pose.current.pitch - 0.12,
              );
            if (event.key === "ArrowDown")
              pose.current.pitch = Math.min(
                Math.PI / 2,
                pose.current.pitch + 0.12,
              );
            redraw.current();
          }
        }}
      />
      {!available && (
        <div className="world-fallback">
          <p>The interactive canvas is unavailable in this browser.</p>
          <Link href="/library">
            Browse the organized library <ArrowRight size={14} />
          </Link>
        </div>
      )}
      <div className="world-stage-bottom">
        <p id="world-instructions">
          <Move size={14} /> Drag to rotate. Click a dot to explore.
          <span className="sr-only">
            {" "}
            Focus the world and use arrow keys to rotate, plus and minus to
            zoom, or Home to reset. The searchable list provides an alternative
            to the canvas.
          </span>
        </p>
        <div
          className="world-controls"
          role="group"
          aria-label="World controls"
        >
          <button
            aria-label={
              spinning ? "Pause world rotation" : "Start world rotation"
            }
            aria-pressed={spinning}
            onClick={() => {
              aim.current = null;
              momentum.current = { yaw: 0, pitch: 0 };
              setSpinning(!spinning);
            }}
          >
            {spinning ? <Pause size={16} /> : <Play size={16} />}
          </button>
          <span className="world-control-divider" />
          <button
            aria-label="Zoom out"
            onClick={() => zoom(-0.15)}
            disabled={zoomLabel <= 65}
          >
            <Minus size={16} />
          </button>
          <output aria-label="World zoom">{zoomLabel}%</output>
          <button
            aria-label="Zoom in"
            onClick={() => zoom(0.15)}
            disabled={zoomLabel >= 165}
          >
            <Plus size={16} />
          </button>
          <button aria-label="Reset world view" onClick={reset}>
            <RotateCcw size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

export function SkillWorld() {
  const [params, setParams] = useCatalogFilters();
  const query = params.get("q") || "";
  const category = params.get("category") || "";
  const runtime = params.get("runtime") || "";
  const results = useMemo(
    () => filterSkills(data.skills, { query, category, runtime }),
    [query, category, runtime],
  );
  const matches = useMemo(
    () => new Set(results.map((skill) => skill.name)),
    [results],
  );
  const [selection, setSelection] = useState("solo-build");
  const selected: Skill | undefined =
    results.find((skill) => skill.name === selection) || results[0];
  const [limit, setLimit] = useState(12);
  useEffect(() => setLimit(12), [query, category, runtime]);
  const select = useCallback((name: string) => setSelection(name), []);
  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: key === "q" });
  };
  return (
    <div className="world-page">
      <div className="world-intro">
        <div>
          <span className="world-eyebrow">
            <Orbit size={14} /> Atlas Lab <span>Experimental</span>
          </span>
          <h1>
            Explore the <em>skill world.</em>
          </h1>
          <p>
            Turn the globe to discover a skill. Select it to read the full
            guide.
          </p>
        </div>
        <Link href="/library" className="secondary-button">
          <ArrowLeft size={15} /> Organized library
        </Link>
      </div>
      <div className="world-workspace">
        <WorldCanvas
          matches={matches}
          selected={selected?.name}
          select={select}
        />
        <aside className="world-inspector" aria-label="Explore world skills">
          <div className="world-inspector-heading">
            <Compass size={18} />
            <strong>Explore skills</strong>
          </div>
          <label className="world-search">
            <Search size={16} />
            <input
              aria-label="Search the skill world"
              placeholder="A skill, a task, an idea…"
              value={query}
              onChange={(event) => update("q", event.target.value)}
            />
            {query && (
              <button
                aria-label="Clear world search"
                onClick={() => update("q", "")}
              >
                <X size={14} />
              </button>
            )}
          </label>
          <label className="world-filter">
            <span>Folder</span>
            <select
              aria-label="World folder"
              value={category}
              onChange={(event) => update("category", event.target.value)}
            >
              <option value="">All {data.categories.length} folders</option>
              {data.categories.map((folder) => (
                <option value={folder.id} key={folder.id}>
                  {folder.label} ({folder.count})
                </option>
              ))}
            </select>
          </label>
          {runtime && (
            <button
              className="reset-button"
              onClick={() => update("runtime", "")}
            >
              {runtime} only <X size={12} />
            </button>
          )}
          <div className="world-result-heading">
            <span role="status">
              {results.length} {results.length === 1 ? "skill" : "skills"} to
              explore
            </span>
            <span>Select to locate</span>
          </div>
          <div className="world-results" aria-label="Matching skills">
            {results.slice(0, limit).map((skill) => (
              <button
                key={skill.name}
                className="world-result"
                aria-pressed={selected?.name === skill.name}
                onClick={() => select(skill.name)}
              >
                <SkillDisc name={skill.name} size={32} />
                <span>{skill.name}</span>
                <ArrowUpRight size={13} />
              </button>
            ))}
            {results.length > limit && (
              <button
                className="world-show-more"
                onClick={() => setLimit((n) => n + 24)}
              >
                Show more skills <Plus size={13} />
              </button>
            )}
            {!results.length && (
              <div className="world-empty">
                <Search size={24} />
                <strong>No matching skills.</strong>
                <p>Try a broader search or a different folder.</p>
                <button className="text-action" onClick={() => setParams({})}>
                  Clear filters <X size={13} />
                </button>
              </div>
            )}
          </div>
          {selected && (
            <section className="world-selection" aria-label="Selected skill">
              <span className="eyebrow">Selected skill</span>
              <h2>{selected.name}</h2>
              <p>{selected.description}</p>
              <span className="world-skill-meta">
                <FolderOpen size={13} />
                {
                  data.categories.find((c) => c.id === selected.category)?.label
                }{" "}
                · {selected.readingMinutes} min read
              </span>
              <Link
                className="primary-button"
                href={`/skill/${encodeURIComponent(selected.name)}`}
              >
                Read the full guide <ArrowRight size={15} />
              </Link>
            </section>
          )}
        </aside>
      </div>
      <div className="world-footnote">
        <span>
          <Orbit size={15} /> A different view of the same collection.
        </span>
        <p>
          Points are skills. Arcs connect skills in the same folder.{" "}
          <Link href="/library">
            Return to the library <ArrowUpRight size={12} />
          </Link>
        </p>
      </div>
    </div>
  );
}
