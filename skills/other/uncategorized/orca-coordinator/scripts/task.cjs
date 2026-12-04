#!/usr/bin/env node
// Create an Orca task from a spec file (+ the shared worker rules) and optionally start a worker on it.
// Passes arguments without a shell, so quotes in specs never break (PowerShell 5.1 mangles them).
//   node task.cjs --run <run_id> --title <title> --spec <spec.md> [--rules <rules.md>] [--lane "<lane text>"]
//                 [--deps task_a,task_b] [--start --agent codex --model <id> --effort high]
//                 [--retry-of <dispatch_id>] [--task <existing_task_id>]   (start an existing task instead)
// Prints one JSON line: {"task":"task_x","dispatch":"ctx_y","state":"ready","effective":{...}}
const { execFileSync } = require("child_process");
const fs = require("fs");
const argv = process.argv;
const arg = (k, d) => { const i = argv.indexOf("--" + k); return i > 0 ? argv[i + 1] : d; };
const has = k => argv.includes("--" + k);
const ORCA = process.env.ORCA_CLI_COMMAND || arg("orca", "orca");
const run = arg("run");
function orca(args) {
  let out = "";
  try { out = execFileSync(ORCA, args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], maxBuffer: 64 << 20, windowsHide: true }); }
  catch (e) { out = String(e.stdout || ""); }
  return JSON.parse(out.slice(out.indexOf("{")) || "{}");
}
let task = arg("task");
if (!task) {
  let spec = fs.readFileSync(arg("spec"), "utf8");
  if (arg("lane")) spec += "\n\nLANE: " + arg("lane") + "\n";
  if (arg("rules")) spec += "\n=== HOW TO WORK (hard rules) ===\n" + fs.readFileSync(arg("rules"), "utf8");
  const a = ["orchestration", "task-create", "--run", run, "--task-title", arg("title"), "--display-name", arg("title"), "--spec", spec, "--json"];
  if (arg("deps")) a.push("--deps", JSON.stringify(arg("deps").split(",")));
  const r = orca(a);
  if (!r.ok) { console.log(JSON.stringify({ error: r.error && r.error.message })); process.exit(1); }
  task = r.result.task.id;
}
const res = { task };
if (has("start")) {
  const a = ["orchestration", "worker-start", "--run", run, "--task", task, "--worktree", arg("worktree", "current"), "--agent", arg("agent", "codex"), "--display-name", arg("name", arg("title", task)), "--json"];
  if (arg("model")) a.push("--model", arg("model"));
  if (arg("effort")) a.push("--effort", arg("effort"));
  if (arg("retry-of")) a.push("--retry-of", arg("retry-of"));
  const s = orca(a);
  Object.assign(res, { dispatch: s.result && s.result.dispatchId, state: s.result && s.result.state, failedStage: s.result && s.result.failedStage, lastError: s.result && s.result.lastError, effective: s.result && s.result.launch && s.result.launch.effective, error: s.error && s.error.message });
}
console.log(JSON.stringify(res));
