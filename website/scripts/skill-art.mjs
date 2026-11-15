// Artwork hints for each skill disc: a product icon when the skill is named
// after a real product, otherwise a topic glyph, plus a seed for the pattern.

// Name token → product domain. Icons are fetched once by
// scripts/fetch-brand-icons.mjs and served from public/brand/.
export const brandDomains = {
  aws: "aws.amazon.com",
  amazon: "aws.amazon.com",
  vercel: "vercel.com",
  cloudflare: "cloudflare.com",
  wrangler: "cloudflare.com",
  workers: "cloudflare.com",
  durable: "cloudflare.com",
  turnstile: "cloudflare.com",
  figma: "figma.com",
  firecrawl: "firecrawl.dev",
  expo: "expo.dev",
  eas: "expo.dev",
  gsap: "gsap.com",
  nextjs: "nextjs.org",
  obsidian: "obsidian.md",
  playwright: "playwright.dev",
  ahrefs: "ahrefs.com",
  bing: "bing.com",
  google: "google.com",
  dataforseo: "dataforseo.com",
  seranking: "seranking.com",
  sora: "openai.com",
  gpt: "openai.com",
  codex: "openai.com",
  claude: "claude.ai",
  kotlin: "kotlinlang.org",
  tailwindcss: "tailwindcss.com",
  typescript: "typescriptlang.org",
  framer: "motion.dev",
  tradingview: "tradingview.com",
  mcp: "modelcontextprotocol.io",
  discord: "discord.com",
  react: "react.dev",
};

// Ordered keyword → glyph rules; the first match wins.
const glyphRules = [
  ["principle", "bulb"],
  ["seo|search|find", "search"],
  ["research|interrogate|why|how|explore|figure", "telescope"],
  ["test|tdd|qa|verif|uat|validate|prove", "flask"],
  [
    "secur|bug-bounty|privacy|legal|compliance|guard|careful|freeze|harden|consent",
    "shield",
  ],
  ["debug|diagnos|bug|forensic|investigate|triage", "bug"],
  ["deploy|ship|launch|release|canary|land$", "rocket"],
  ["perf|benchmark|speed|fast|optimi", "gauge"],
  ["motion|animat|scroll|cinematic|micro|transition", "sparkles"],
  [
    "design|ui|ux|taste|brand|visual|interface|brutalist|minimal|landing",
    "palette",
  ],
  ["image|imagegen|video|pdf|photo|diagram|canvas", "image"],
  [
    "writ|doc|article|copy|resume|edit|changelog|content|note|beats|fragments|shape|teach",
    "pen",
  ],
  ["review|pr$|merge|git|commit|branch", "git"],
  [
    "plan|spec|prd|milestone|phase|roadmap|ticket|issue|backlog|todo|questionnaire",
    "map",
  ],
  ["mobile|ios|native|swiftui|jetpack", "phone"],
  [
    "growth|retention|funnel|pricing|paywall|activation|onboarding|trial|viral|lifecycle|experiment|metric|dashboard",
    "trend",
  ],
  ["data|database|json|graph", "database"],
  ["browser|browse|scrape|crawl|web", "globe"],
  ["cli|terminal|shell|command", "terminal"],
  [
    "agent|swarm|loop|orchestr|handoff|delegate|parallel|routing|escalat",
    "bot",
  ],
];

export function hashName(name) {
  let hash = 2166136261;
  for (const char of name)
    hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
  return hash >>> 0;
}

export function skillArt(name) {
  const tokens = name.toLowerCase().split(/[-_]+/).filter(Boolean);
  const brandToken = tokens.find((token) => brandDomains[token]);
  const glyph = glyphRules.find(([pattern]) =>
    tokens.some((token) => new RegExp(`^(?:${pattern})`).test(token)),
  )?.[1];
  const seed = hashName(name);
  return {
    brand: brandToken ? brandDomains[brandToken] : null,
    glyph: glyph || null,
    angle: seed % 360,
    tint: (seed >> 9) % 5,
  };
}
