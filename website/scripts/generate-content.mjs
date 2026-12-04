import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { parse } from "yaml";
import { categoryInfo, runtimeOrder } from "./catalog.mjs";

const app = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const repo = path.resolve(app, "..");
const python = process.platform === "win32" ? "python" : "python3";
execFileSync(python, [path.join(repo, "scripts", "build_atlas.py"), "build"], { cwd: repo, stdio: "inherit" });
const output = path.join(app, "public", "data");
const generated = path.join(app, "src", "generated");
const catalog = JSON.parse(
  (
    await fs.readFile(path.join(repo, "catalog", "skills.json"), "utf8")
  ).replace(/^\uFEFF/, ""),
);
if (catalog.skills.length !== catalog.skillCount)
  throw new Error("Catalog count does not match its entries.");
await fs.mkdir(output, { recursive: true });
await fs.mkdir(generated, { recursive: true });
const sourceRoot = "https://github.com/peterish8/prats-skill-atlas/blob/main/";
const warnings = [];
const documents = new Map();
const digest = (text) =>
  crypto.createHash("sha256").update(text).digest("hex").slice(0, 24);

function parseDocument(raw, name) {
  const match = /^\uFEFF?---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(raw);
  if (!match) return { data: {}, content: raw };
  const content = raw.slice(match[0].length);
  try {
    return { data: parse(match[1]) || {}, content };
  } catch {
    warnings.push(
      `Unparseable upstream YAML: ${name}; preserving the instruction body.`,
    );
    return { data: {}, content };
  }
}

async function documentUrl(raw, filename) {
  const hash = digest(raw);
  if (!documents.has(hash)) {
    const parsed = parseDocument(raw, filename);
    const payload = { body: parsed.content.trim(), raw };
    documents.set(hash, payload);
    await fs.writeFile(
      path.join(output, `doc-${hash}.json`),
      JSON.stringify(payload),
    );
  }
  return `/data/doc-${hash}.json`;
}

async function filesIn(directory, relative = "") {
  const result = [];
  const entries = await fs.readdir(directory, { withFileTypes: true });
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    if (entry.isSymbolicLink())
      throw new Error(`Symlink in public package: ${directory}/${entry.name}`);
    if (
      [
        ".git",
        "node_modules",
        "__pycache__",
        "dist",
        "build",
        ".venv",
      ].includes(entry.name)
    )
      continue;
    const child = path.join(directory, entry.name);
    const childRelative = `${relative}${entry.name}`;
    if (entry.isDirectory())
      result.push(...(await filesIn(child, `${childRelative}/`)));
    else {
      const stat = await fs.stat(child);
      result.push({
        path: childRelative,
        bytes: stat.size,
        ...(entry.name.toLowerCase().endsWith(".md")
          ? {
              document: await documentUrl(
                await fs.readFile(child, "utf8"),
                child,
              ),
            }
          : {}),
      });
    }
  }
  return result;
}

const names = new Set();
const skills = [];
let runtimePackages = 0;
async function buildSkill(skill) {
  if (names.has(skill.name) || !/^[a-zA-Z0-9_-]+$/.test(skill.name))
    throw new Error(`Invalid or duplicate skill: ${skill.name}`);
  names.add(skill.name);
  const variants = {};
  let description = skill.description;
  for (const runtime of runtimeOrder.filter((r) => skill.paths[r])) {
    const source = skill.paths[runtime];
    const absolute = path.resolve(repo, source);
    if (
      !absolute.startsWith(repo + path.sep) ||
      path.basename(absolute) !== "SKILL.md"
    )
      throw new Error(`Invalid entrypoint: ${source}`);
    const packageDir = path.dirname(absolute);
    if (!(await fs.readdir(packageDir)).includes("SKILL.md"))
      throw new Error(`Entrypoint casing mismatch: ${source}`);
    const raw = await fs.readFile(absolute, "utf8");
    const parsed = parseDocument(raw, source);
    if (
      runtime === runtimeOrder.find((r) => skill.paths[r]) &&
      typeof parsed.data.description === "string"
    )
      description = parsed.data.description;
    variants[runtime] = {
      source,
      sourceUrl: sourceRoot + source,
      document: await documentUrl(raw, source),
      files: await filesIn(packageDir),
    };
    runtimePackages++;
  }
  description = (description || "").replace(/\s+/g, " ").trim();
  if (
    !description ||
    /^[>|][-+]?\d*$/.test(description) ||
    /\bTODO\b/i.test(description)
  )
    description = `Read the ${skill.name} guide, instructions, and supporting resources.`;
  const defaultRuntime = runtimeOrder.find((r) => variants[r]);
  if (!defaultRuntime) throw new Error(`No runtime for ${skill.name}`);
  const detail = { name: skill.name, variants };
  await fs.writeFile(
    path.join(output, `${skill.name}.json`),
    JSON.stringify(detail),
  );
  skills.push({
    name: skill.name,
    category: skill.category,
    subcategory: skill.subcategory,
    presentIn: skill.presentIn.filter((runtime) =>
      runtimeOrder.includes(runtime),
    ),
    description,
    defaultRuntime,
    fileCount: variants[defaultRuntime].files.length,
    readingMinutes: Math.max(
      1,
      Math.ceil(
        documents
          .get(variants[defaultRuntime].document.slice(10, -5))
          .body.split(/\s+/).length / 220,
      ),
    ),
  });
}
let cursor = 0;
await Promise.all(
  Array.from({ length: 8 }, async () => {
    while (cursor < catalog.skills.length) {
      const skill = catalog.skills[cursor++];
      await buildSkill(skill);
    }
  }),
);
const categories = Object.entries(categoryInfo).flatMap(
  ([id, [label, description, icon]]) => {
    const entries = skills.filter((s) => s.category === id);
    if (!entries.length) return [];
    const subcategories = [...new Set(entries.map((s) => s.subcategory))]
      .sort()
      .map((sub) => ({
        id: sub,
        count: entries.filter((s) => s.subcategory === sub).length,
      }));
    return [
      { id, label, description, icon, count: entries.length, subcategories },
    ];
  },
);
if (categories.reduce((n, c) => n + c.count, 0) !== skills.length)
  throw new Error("A catalog category is not registered.");
const revision = execFileSync("git", ["rev-parse", "--short=12", "HEAD"], {
  cwd: repo,
  encoding: "utf8",
}).trim();
const data = {
  skills: skills.sort((a, b) => a.name.localeCompare(b.name)),
  categories,
  skillCount: skills.length,
  runtimePackages,
  runtimes: runtimeOrder.map((name) => ({
    name,
    count: skills.filter((s) => s.presentIn.includes(name)).length,
  })),
  revision,
};
await fs.writeFile(path.join(generated, "catalog.json"), JSON.stringify(data));
await fs.writeFile(path.join(output, "catalog.json"), JSON.stringify(data));
console.log(
  `Generated ${skills.length} skill pages, ${runtimePackages} runtime packages, and ${documents.size} unique Markdown documents.`,
);
if (warnings.length) console.log([...new Set(warnings)].join("\n"));
