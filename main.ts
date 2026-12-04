// Seven-Day Desk-Break Plan — make.fun entry
// Writes the 7-day plan to /output/entry.txt (gate: 1-1000 UTF-8 chars).
// One routine per day, 5 minutes or less, no equipment.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLAN = `THE 4:47 PM RESET — a 7-day desk-break plan. 5 minutes a day, no equipment. It is 4:47 pm: shoulders at your ears, eyes burning, back glued to the chair.

DAY 1 — NECK: 10 chin tucks, hold 3 s; ear-to-shoulder stretch, 20 s a side. Never circle your neck.
DAY 2 — EYES: 20-20-20: every 20 min, look 20 ft away for 20 s; then 10 slow blinks, palms over eyes 30 s.
DAY 3 — SHOULDERS: 10 slow backward rolls; squeeze shoulder blades, hold 5 s, 8 reps.
DAY 4 — LOWER BACK: Seated twist 30 s each side; stand, hands on hips, gentle back bend, 5 s, 5 reps.
DAY 5 — WRISTS: 10 wrist circles each way; prayer stretch 15 s; spread fingers wide, hold 5 s, 5 reps.
DAY 6 — POSTURE: Sit tall, feet flat, screen at eye level; 10 shoulder-blade squeezes; stand, arms overhead 20 s.
DAY 7 — RETEST: Repeat Day 1 chin tucks — easier means it worked. Then box breathing: in 4, hold 4, out 4, hold 4, 5 rounds.

Safety: move slowly, never bounce or force a stretch; stop at sharp pain or dizziness.`;

// The gate needs 1-1000 UTF-8 characters of non-blank text; refuse to
// write anything outside it rather than submitting an invalid entry.
if (PLAN.length < 1 || PLAN.length > 1000 || PLAN.trim().length === 0) {
  throw new Error(`Plan is ${PLAN.length} chars; the gate needs 1-1000.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PLAN + "\n", "utf8");
console.log(`Wrote ${join(outDir, "entry.txt")} (${PLAN.length + 1} chars)`);
