// Seven-Day Desk-Break Plan — make.fun entry (u-kiencx-seven-day-desk-break-plan-ca8b5309).
// Writes the 7-day plan to /output/entry.txt for the judge.
// Node 22.18+ runs this TypeScript file as-is; no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLAN = [
  "Seven-day desk-break plan: 5 minutes a day, no equipment, at your desk.",
  "Every day ends the same: gaze out the window 20 s, then 4 slow breaths, in 4 s, out 6 s. Move slowly, never force a stretch; stop if it hurts.",
  "Day 1, 09:40 - Neck: pull chin back x10, hold 5 s; ear to shoulder 20 s a side; neck half-circles x5.",
  "Day 2, 11:20 - Eyes: look 20 ft away 20 s; thumb at arm's length 10 s, x5; blink x15; cover eyes with palms 20 s.",
  "Day 3, 13:05 - Shoulders: rolls x10 each way; squeeze blades, hold 5 s, x6; arms overhead 20 s.",
  "Day 4, 15:20 - Spine: seated twist 20 s a side; round then arch back in chair x8; side bend 15 s a side, feet flat.",
  "Day 5, 10:30 - Hands: wrist circles x10 each way; spread fingers x10; fist-open x10; shake hands 10 s.",
  "Day 6, 11:00 - Posture: sit tall, chin tucks x10; blades down and back, hold 10 s, x5; slow stand-sit x5.",
  "Day 7, 15:20 - Best of the week: chin tucks x10, shoulder rolls x10, seated twist 20 s a side, arms overhead 20 s.",
].join("\n");

// The gate needs 1-1000 UTF-8 characters of non-blank text; refuse to
// write anything outside it rather than submitting an invalid entry.
if (PLAN.length < 1 || PLAN.length > 1000 || PLAN.trim().length === 0) {
  throw new Error(`Plan is ${PLAN.length} chars; the gate needs 1-1000.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PLAN + "\n", "utf8");
console.log(PLAN);
console.log(`Wrote ${join(outDir, "entry.txt")} (${PLAN.length + 1} chars)`);
