// One-off maintenance: download product icons for skill discs into
// public/brand/ so visitors never request a third-party image service.
// Run after adding a domain to brandDomains: node scripts/fetch-brand-icons.mjs
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { brandDomains } from "./skill-art.mjs";

const target = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../public/brand",
);
await fs.mkdir(target, { recursive: true });
for (const domain of new Set(Object.values(brandDomains))) {
  const file = path.join(target, `${domain}.png`);
  try {
    await fs.access(file);
    continue;
  } catch {}
  const response = await fetch(
    `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128`,
  );
  if (!response.ok) {
    console.warn(`Skipped ${domain}: HTTP ${response.status}`);
    continue;
  }
  await fs.writeFile(file, Buffer.from(await response.arrayBuffer()));
  console.log(`Saved ${domain}`);
}
