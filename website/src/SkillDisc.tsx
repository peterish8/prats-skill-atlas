"use client";

import { useState, type CSSProperties } from "react";
import {
  Bot,
  Bug,
  Database,
  FlaskConical,
  Folder,
  Gauge,
  GitPullRequest,
  Globe,
  Image as ImageIcon,
  Lightbulb,
  Map,
  Palette,
  PenLine,
  Rocket,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Telescope,
  TerminalSquare,
  TrendingUp,
} from "lucide-react";
import { skillArt } from "../scripts/skill-art.mjs";

const glyphs: Record<string, typeof Folder> = {
  bulb: Lightbulb,
  search: Search,
  telescope: Telescope,
  flask: FlaskConical,
  shield: ShieldCheck,
  bug: Bug,
  rocket: Rocket,
  gauge: Gauge,
  sparkles: Sparkles,
  palette: Palette,
  image: ImageIcon,
  pen: PenLine,
  git: GitPullRequest,
  map: Map,
  phone: Smartphone,
  trend: TrendingUp,
  database: Database,
  globe: Globe,
  terminal: TerminalSquare,
  bot: Bot,
};

// A record-like disc: grooves and a light sweep seeded by the skill name,
// with the product icon or topic glyph on the centre label.
export function SkillDisc({
  name,
  fallback: Fallback = Folder,
  size = 44,
}: {
  name: string;
  fallback?: typeof Folder;
  size?: number;
}) {
  const art = skillArt(name);
  const [brandFailed, setBrandFailed] = useState(false);
  const Glyph = (art.glyph && glyphs[art.glyph]) || Fallback;
  const style = {
    "--disc-size": `${size}px`,
    "--disc-angle": `${art.angle}deg`,
  } as CSSProperties;
  return (
    <span
      className={`skill-disc disc-tint-${art.tint}`}
      style={style}
      aria-hidden="true"
    >
      <span className="disc-label">
        {art.brand && !brandFailed ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`/brand/${art.brand}.png`}
            alt=""
            width={Math.round(size * 0.34)}
            height={Math.round(size * 0.34)}
            loading="lazy"
            onError={() => setBrandFailed(true)}
          />
        ) : (
          <Glyph size={Math.round(size * 0.32)} strokeWidth={1.6} />
        )}
      </span>
    </span>
  );
}
