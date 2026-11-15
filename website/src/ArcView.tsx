"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, Orbit } from "lucide-react";
import data from "./generated/catalog.json";
import { SkillDisc } from "./SkillDisc";

type Skill = (typeof data.skills)[number];
const labels = new Map(data.categories.map((c) => [c.id, c.label]));

// Experimental browsing: skills sit on a curve. Scrolling rolls them along
// it; the centred skill opens up with its summary and an Open pill.
// Positions are written straight to CSS variables, not React state.
export function ArcView({ skills }: { skills: Skill[] }) {
  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const element = scroller.current;
    if (!element) return;
    let frame = 0;
    const layout = () => {
      frame = 0;
      const middle = element.scrollTop + element.clientHeight / 2;
      const half = element.clientHeight / 2;
      let best = 0;
      let bestDistance = Infinity;
      element
        .querySelectorAll<HTMLElement>(".arc-item")
        .forEach((item, index) => {
          const centre = item.offsetTop + item.offsetHeight / 2;
          // Normalise against ~55% of the half-height so the curve bends
          // noticeably within the visible rows.
          const offset = (centre - middle) / (half * 0.55);
          if (Math.abs(offset) > 2.4) return;
          const t = Math.max(-1.3, Math.min(1.3, offset));
          item.style.setProperty("--x", `${(1 - Math.cos(t * 1.4)) * 300}px`);
          item.style.setProperty("--r", `${-t * 30}deg`);
          item.style.setProperty(
            "--o",
            `${1 - Math.min(1, Math.abs(t)) * 0.7}`,
          );
          item.style.setProperty(
            "--s",
            `${1 - Math.min(1, Math.abs(t)) * 0.18}`,
          );
          if (Math.abs(centre - middle) < bestDistance) {
            bestDistance = Math.abs(centre - middle);
            best = index;
          }
        });
      setActive((previous) => (previous === best ? previous : best));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(layout);
    };
    layout();
    element.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      element.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [skills]);
  const centre = (index: number) => {
    const items =
      scroller.current?.querySelectorAll<HTMLElement>(".arc-item a");
    const target = items?.[index];
    if (!target) return;
    target.focus({ preventScroll: true });
    target
      .closest("li")
      ?.scrollIntoView({ block: "center", behavior: "smooth" });
  };
  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    centre(
      Math.max(
        0,
        Math.min(
          skills.length - 1,
          active + (event.key === "ArrowDown" ? 1 : -1),
        ),
      ),
    );
  };
  return (
    <section className="arc-view" aria-label="Arc view of the results">
      <div className="arc-heading">
        <span>
          <Orbit size={16} /> Explore on the arc
        </span>
        <small>
          {active + 1} / {skills.length} · scroll or use ↑ ↓
        </small>
      </div>
      <div className="arc-scroller" ref={scroller} onKeyDown={onKey}>
        <ol>
          {skills.map((skill, index) => (
            <li
              key={skill.name}
              className="arc-item"
              data-active={index === active}
            >
              <Link
                href={`/skill/${encodeURIComponent(skill.name)}`}
                onFocus={() =>
                  index !== active &&
                  scroller.current
                    ?.querySelectorAll(".arc-item")
                    [index]?.scrollIntoView({ block: "center" })
                }
              >
                <SkillDisc
                  name={skill.name}
                  size={index === active ? 84 : 64}
                />
                <span className="arc-copy">
                  <strong>{skill.name}</strong>
                  <small>{labels.get(skill.category)}</small>
                  {index === active && <em>{skill.description}</em>}
                </span>
                {index === active && (
                  <span className="arc-open">
                    Open <ArrowUpRight size={14} />
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
