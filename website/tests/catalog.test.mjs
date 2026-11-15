import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { filterSkills, markdownHeadings } from "../scripts/catalog.mjs";

const skills = [
  {
    name: "solo-build",
    description: "Verify production behavior",
    category: "agent-workflows",
    subcategory: "coordination",
    presentIn: ["Claude", "Codex"],
  },
  {
    name: "design-kit",
    description: "Create interfaces",
    category: "design",
    subcategory: "web-ui",
    presentIn: ["Claude"],
  },
];
test("search matches normalized names, multiple terms, and folder names", () => {
  assert.deepEqual(
    filterSkills(skills, { query: "solo build" }).map((s) => s.name),
    ["solo-build"],
  );
  assert.equal(filterSkills(skills, { query: "verify behavior" }).length, 1);
  assert.equal(filterSkills(skills, { query: "web ui" }).length, 1);
  assert.equal(filterSkills(skills, { query: "verify impossible" }).length, 0);
});
test("folder, runtime and alphabet filters intersect", () => {
  assert.equal(
    filterSkills(skills, { category: "design", runtime: "Codex" }).length,
    0,
  );
  assert.equal(
    filterSkills(skills, {
      subcategory: "coordination",
      runtime: "Codex",
      letter: "S",
    }).length,
    1,
  );
  assert.equal(filterSkills(skills, { letter: "D" })[0].name, "design-kit");
});
test("section index ignores code fences and disambiguates repeated headings", () => {
  const headings = markdownHeadings(
    "# Guide\n## **Setup**\n```md\n## Fake\n```\n## Setup\n### 日本語",
  );
  assert.deepEqual(
    headings.map((h) => h.id),
    ["guide", "setup", "setup-1", "日本語"],
  );
  assert.deepEqual(
    headings.map((h) => h.line),
    [1, 2, 6, 7],
  );
  assert.deepEqual(
    markdownHeadings("# Guide\n## Setup"),
    markdownHeadings("# Guide\n## Setup"),
  );
});
test("every generated skill and runtime has its readable entrypoint and package files", async () => {
  const catalog = JSON.parse(
    await fs.readFile(
      new URL("../src/generated/catalog.json", import.meta.url),
      "utf8",
    ),
  );
  assert.equal(catalog.skills.length, catalog.skillCount);
  assert.equal(
    new Set(catalog.skills.map((s) => s.name)).size,
    catalog.skillCount,
  );
  let packages = 0;
  for (const skill of catalog.skills) {
    const detail = JSON.parse(
      await fs.readFile(
        new URL(`../public/data/${skill.name}.json`, import.meta.url),
        "utf8",
      ),
    );
    assert.equal(detail.name, skill.name);
    assert.ok(skill.description && ![">", "|"].includes(skill.description));
    for (const runtime of skill.presentIn) {
      const variant = detail.variants[runtime];
      assert.ok(variant, `${skill.name}/${runtime}`);
      assert.ok(variant.files.some((file) => file.path === "SKILL.md"));
      const document = JSON.parse(
        await fs.readFile(
          new URL(`../public${variant.document}`, import.meta.url),
          "utf8",
        ),
      );
      assert.ok(document.body.trim(), `${skill.name}/${runtime} body`);
      assert.ok(document.raw.trim());
      for (const file of variant.files.filter((f) => f.document))
        await fs.access(new URL(`../public${file.document}`, import.meta.url));
      packages++;
    }
  }
  assert.equal(packages, catalog.runtimePackages);
  assert.equal(
    catalog.categories.reduce((n, c) => n + c.count, 0),
    catalog.skillCount,
  );
});
