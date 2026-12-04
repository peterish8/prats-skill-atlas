#!/usr/bin/env node
// Stall watchdog for any Orca run. Worker messages are PUSHED by a separate
// `orca orchestration check --wait` listener; this only catches workers that stop.
//   node watchdog.cjs --run <run_id> [--every-min 5] [--idle-min 5] [--busy-max-min 25]
// Every interval, for each dispatch that is still active:
//   - agent process EXITED without worker_done -> print "DEAD ..." and exit 0 (wakes the coordinator)
//   - transcript quiet > idle and its last record is not a still-running tool call -> send a
//     "continue, edit code" nudge (at most once per idle window per dispatch)
// Uses execFileSync without a shell, so arguments are passed safely on Windows and POSIX.
const { execFileSync } = require("child_process");
const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const RUN = arg("run");
if (!RUN) { console.error("usage: watchdog.cjs --run <run_id> [--every-min 5] [--idle-min 5]"); process.exit(2); }
const EVERY = +arg("every-min", 5) * 60e3, IDLE = +arg("idle-min", 5) * 60e3, BUSY = +arg("busy-max-min", 25) * 60e3;
const ORCA = process.env.ORCA_CLI_COMMAND || arg("orca", "orca");
const NUDGE = arg("nudge", "Watchdog: your dispatch is ACTIVE and you stopped. Do NOT reply with a status or an acknowledgement. In THIS turn, do the next unfinished step of your task (edit files, then run the task's check/test command with a long shell timeout), then the next one. Keep going until the acceptance in your spec is met, write the report and send worker_done. Ask the coordinator only if truly blocked, and WAIT for the answer. Before you end ANY turn, send the coordinator an Orca message: worker_done if finished, else a progress status (done so far, next step, blocker). Never end a turn silently.");
const lastNudge = {};

function orca(args) {
  try {
    const out = execFileSync(ORCA, args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], maxBuffer: 64 << 20, windowsHide: true });
    return JSON.parse(out.slice(out.indexOf("{")));
  } catch { return null; }
}
function activity(d) {
  let cursor = null, last = 0, kind = "";
  for (let i = 0; i < 50; i++) {
    const r = orca(["orchestration", "worker-read", "--dispatch", d, "--source", "transcript", "--limit", "200", "--json", ...(cursor ? ["--cursor", cursor] : [])]);
    const t = r && r.result && r.result.transcript; if (!t) break;
    for (const m of t.messages || []) if (m.timestamp >= last) {
      last = m.timestamp;
      const k = (m.blocks || []).map(b => b.type);
      kind = k.includes("tool-call") && !k.includes("tool-result") ? "tool-call" : m.role;
    }
    if (!t.messages || !t.messages.length || !t.nextCursor || t.nextCursor === cursor) break;
    cursor = t.nextCursor;
  }
  return { last, kind };
}
function tick() {
  const now = Date.now();
  const l = orca(["orchestration", "worker-list", "--run", RUN, "--json"]);
  for (const w of (l && l.result && l.result.workers) || []) {
    const p = w.projection || {};
    if (!p.stage || p.stage.dispatch !== "dispatched") continue;
    const d = w.dispatchId;
    if (p.liveness && p.liveness.verdict === "exited") {
      console.log(new Date().toISOString(), "DEAD", d, "task", w.taskId, "exited without worker_done");
      process.exit(0);
    }
    const { last, kind } = activity(d), idle = last ? now - last : 0;
    if (!last || idle < IDLE || (kind === "tool-call" && idle < BUSY)) continue;
    if (lastNudge[d] && now - lastNudge[d] < IDLE) continue;
    const r = orca(["orchestration", "send", "--run", RUN, "--to", "dispatch:" + d, "--subject", "Watchdog: continue your task", "--body", NUDGE, "--priority", "high", "--json"]);
    lastNudge[d] = now;
    console.log(new Date().toISOString(), "nudged", d, "idle", Math.round(idle / 1e3) + "s", "last", kind, r && r.ok);
  }
}
tick(); setInterval(tick, EVERY);
