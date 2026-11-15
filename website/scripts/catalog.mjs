// Grok and Antigravity read the shared Agents packages, so the website
// presents the three distinct instruction trees.
export const runtimeOrder = ["Claude", "Codex", "Agents"];
export const categoryInfo = {
  "agent-workflows": [
    "Agent workflows",
    "Plan, coordinate, review, and ship with your agent.",
    "workflow",
  ],
  architecture: [
    "Architecture",
    "Shape systems, contracts, and technical decisions.",
    "layers",
  ],
  backend: [
    "Backend",
    "APIs, databases, cloud platforms, and server logic.",
    "database",
  ],
  design: [
    "Design",
    "Visual craft, motion, and thoughtful user experiences.",
    "palette",
  ],
  devops: [
    "DevOps",
    "Delivery, infrastructure, and production operations.",
    "terminal",
  ],
  docs: ["Documentation", "Write, maintain, and communicate clearly.", "book"],
  frontend: [
    "Frontend",
    "Build interfaces that feel good and work well.",
    "layout",
  ],
  integrations: [
    "Integrations",
    "Connect tools, services, and platforms.",
    "plug",
  ],
  mobile: ["Mobile", "Native and cross-platform app development.", "phone"],
  planning: [
    "Planning",
    "Turn a broad idea into an actionable plan.",
    "compass",
  ],
  "product-growth": [
    "Product & growth",
    "Research, activation, experiments, and retention.",
    "sprout",
  ],
  "research-data": [
    "Research & data",
    "Explore sources, analyze data, and uncover patterns.",
    "search",
  ],
  security: [
    "Security",
    "Protect applications, permissions, and private data.",
    "shield",
  ],
  specialists: [
    "Specialists",
    "Focused expertise for specific domains.",
    "sparkles",
  ],
  testing: ["Testing", "Verify behavior and catch regressions.", "check"],
  "tools-utilities": [
    "Tools & utilities",
    "Small, useful tools for everyday work.",
    "wrench",
  ],
  other: ["More skills", "Explore the rest of the collection.", "folder"],
};

export const humanize = (value) =>
  value.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
export const normalize = (value) =>
  value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[-_/]/g, " ");

export function filterSkills(
  skills,
  {
    query = "",
    category = "",
    subcategory = "",
    runtime = "",
    letter = "",
  } = {},
) {
  const terms = normalize(query).trim().split(/\s+/).filter(Boolean);
  return skills
    .filter((skill) => {
      if (category && skill.category !== category) return false;
      if (subcategory && skill.subcategory !== subcategory) return false;
      if (runtime && !skill.presentIn.includes(runtime)) return false;
      if (letter && skill.name[0].toUpperCase() !== letter) return false;
      const haystack = normalize(
        `${skill.name} ${skill.description} ${skill.category} ${skill.subcategory}`,
      );
      return terms.every((term) => haystack.includes(term));
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function markdownHeadings(markdown) {
  const counts = new Map();
  let fence = null;
  return markdown.split("\n").flatMap((line, index) => {
    const fenceMatch = /^\s{0,3}(`{3,}|~{3,})/.exec(line);
    if (fenceMatch) {
      if (!fence) fence = fenceMatch[1][0];
      else if (fence === fenceMatch[1][0]) fence = null;
      return [];
    }
    if (fence) return [];
    const match = /^\s{0,3}(#{1,3})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!match) return [];
    const text = match[2]
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .replace(/[*_`]/g, "");
    const base = headingSlug(text);
    const count = counts.get(base) || 0;
    counts.set(base, count + 1);
    return [
      {
        text,
        level: match[1].length,
        line: index + 1,
        id: `${base}${count ? `-${count}` : ""}`,
      },
    ];
  });
}

export function headingSlug(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s+/g, "-");
}
