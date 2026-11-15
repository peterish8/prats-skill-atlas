import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(app, ".vercel", "output");
const target = path.join(output, "static");
if (!target.startsWith(app + path.sep))
  throw new Error("Output must stay inside website directory.");
await fs.access(path.join(app, "out", "index.html"));
await fs.rm(output, { recursive: true, force: true });
await fs.mkdir(target, { recursive: true });
await fs.cp(path.join(app, "out"), target, { recursive: true });
await fs.writeFile(
  path.join(output, "config.json"),
  JSON.stringify(
    {
      version: 3,
      routes: [
        {
          src: "/(.*)",
          headers: {
            "X-Content-Type-Options": "nosniff",
            "Referrer-Policy": "strict-origin-when-cross-origin",
            "X-Frame-Options": "DENY",
          },
          continue: true,
        },
        { handle: "filesystem" },
        { src: "/.*", dest: "/404.html", status: 404 },
      ],
    },
    null,
    2,
  ),
);
await fs.writeFile(
  path.join(output, "builds.json"),
  JSON.stringify({ target: "production" }),
);
console.log(
  "Prepared production Vercel output from the Next.js static export.",
);
