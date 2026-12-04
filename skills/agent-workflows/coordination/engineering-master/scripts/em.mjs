#!/usr/bin/env node
// Entry-point shim. Finds the engineering-master package and forwards to its CLI.
// Lookup order: ENGINEERING_MASTER_HOME, ./em-home.json next to SKILL.md (copy installs),
// then the real (symlink-resolved) parent of this skill directory (canonical or linked installs).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const skillDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const expand = (p) => (p === '~' || p.startsWith('~/') ? path.join(os.homedir(), p.slice(2)) : p);
const isPackage = (dir) => fs.existsSync(path.join(dir, 'registry', 'skill-registry.json')) && fs.existsSync(path.join(dir, 'scripts', 'em.mjs'));

const candidates = [];
if (process.env.ENGINEERING_MASTER_HOME) candidates.push(expand(process.env.ENGINEERING_MASTER_HOME));
const pointer = path.join(skillDir, 'em-home.json');
if (fs.existsSync(pointer)) {
  try {
    const ref = expand(JSON.parse(fs.readFileSync(pointer, 'utf8')).home);
    candidates.push(path.isAbsolute(ref) ? ref : path.resolve(skillDir, ref));
  } catch { /* fall through */ }
}
try { candidates.push(path.dirname(fs.realpathSync(skillDir))); } catch { /* fall through */ }
candidates.push(path.join(os.homedir(), '.agents', 'engineering-master'));

const home = candidates.find(isPackage);
if (!home) {
  console.error(`engineering-master library not found. Looked in:\n  ${candidates.join('\n  ')}\nInstall the full package or set ENGINEERING_MASTER_HOME.`);
  process.exit(3);
}
process.env.ENGINEERING_MASTER_HOME = home;
await import(pathToFileURL(path.join(home, 'scripts', 'em.mjs')).href);
