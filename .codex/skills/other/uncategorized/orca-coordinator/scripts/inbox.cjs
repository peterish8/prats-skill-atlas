#!/usr/bin/env node
// Drain the coordinator inbox compactly: auto-ack batches that only hold heartbeats,
// print the first batch with a real message (one line per message) and leave it un-acked.
//   node inbox.cjs --run <run_id> [--ack <delivery_id>]
const { execFileSync } = require("child_process");
const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const RUN = arg("run"), ORCA = process.env.ORCA_CLI_COMMAND || "orca";
function orca(args) {
  try { const o = execFileSync(ORCA, args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], windowsHide: true, maxBuffer: 64 << 20 }); return JSON.parse(o.slice(o.indexOf("{"))); }
  catch { return null; }
}
let ack = arg("ack");
for (let i = 0; i < 50; i++) {
  const r = orca(["orchestration", "check", "--run", RUN, "--json", ...(ack ? ["--ack", ack] : [])]);
  const res = r && r.result; ack = null;
  if (!res || !res.count) { console.log("inbox empty"); break; }
  const real = res.messages.filter(m => m.type !== "heartbeat");
  if (!real.length) { ack = res.deliveryId; continue; }
  console.log("delivery " + res.deliveryId);
  for (const m of real) {
    let p = {}; try { p = JSON.parse(m.payload || "{}"); } catch {}
    console.log(`[${m.type}] id=${m.id} task=${p.taskId || "-"} dispatch=${p.dispatchId || "-"} outcome=${p.outcome || "-"} :: ${m.subject} :: ${(m.body || "").replace(/\s+/g, " ").slice(0, 600)}${p.reportPath ? " :: report=" + p.reportPath : ""}`);
  }
  break;
}
