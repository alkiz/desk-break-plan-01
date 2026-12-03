// Seven-Day Desk-Break Plan — make.fun bounty
// u-kiencx-seven-day-desk-break-plan-ca8b5309
// Writes the plan (one 5-minute, no-equipment routine a day) to /output/entry.txt
// (or MAKEFUN_OUTPUT_DIR when set, for local runs).
// The gate needs 1–1000 UTF-8 characters; the plan below is 945 characters.
// Deterministic: two runs write the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const plan = [
  "Seven-Day Desk-Break Plan: 5 min a day, no equipment. Start when your coffee goes cold.",
  "Mon 10:30 — Neck: 6 chin tucks, hold 5 sec. Eyes: 20 ft, 20 sec. Sit tall. Breathe 4 in, 6 out, x4.",
  "Tue 10:30 — Shoulders: 8 slow rolls each way; blade squeeze, 5 sec, x4. Blink x10. Breathe 4 in, 6 out, x4.",
  "Wed 10:30 — Spine: seated twist each side, hold 15 sec; arch and round 5x. Eyes: 20 ft, 20 sec. Breathe 4 in, 6 out, x4.",
  "Thu 10:30 — Wrists: 10 circles each way; finger spread, 5 sec, x3. Ears over shoulders. Breathe 4 in, 6 out, x4.",
  "Fri 10:30 — Legs: stand, hold chair: 10 calf raises, 10 knee lifts a side. Eyes: 20 ft, 20 sec. Breathe 4 in, 6 out, x4.",
  "Sat 11:00 — Favourites: best Mon-Fri move twice. Eyes: 20 ft, 20 sec. Breathe 4 in, 6 out, x6.",
  "Sun 11:00 — Teach it: show one move to someone nearby; teaching makes it stick. Then the whole week in 5 min. Breathe 4 in, 6 out, x6.",
  "Slow, never bounce or force. Stop if it hurts or you feel dizzy.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), plan + "\n", "utf8");
console.log(`Wrote ${join(outDir, "entry.txt")} (${[...plan].length} chars)`);
