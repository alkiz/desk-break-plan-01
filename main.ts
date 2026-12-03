// main.ts - Seven-Day Desk-Break Plan entry program (Node 22, stdlib only).
//
// Writes the seven-day desk-break plan to /output/entry.txt
// (or MAKEFUN_OUTPUT_DIR when set, for local runs).
// The plan is 941 characters: inside the gate of 1-1000 characters.
// Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The program is deterministic: two runs write the same bytes.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const PLAN = "Seven-Day Desk-Break Plan: 5 min a day, no equipment, at your desk. Start when your coffee goes cold.\nEvery day: look 6 m away 20 s, blink 10x; finish with 4 slow breaths, in 4 s, out 6 s.\nDay 1 - 09:30 neck: 10 chin tucks, hold 5 s; 5 neck rolls each way; 10 shoulder rolls back.\nDay 2 - 11:00 shoulders: 10 blade squeezes, hold 5 s; 10 arm circles each way; clasp hands behind back, lift 15 s.\nDay 3 - 13:15 eyes: look 6 m away 20 s x3; 10 slow blinks; warm palms over closed eyes 30 s.\nDay 4 - 15:00 back: seated twist each side, hold 20 s; arch and round back 8x; stand, reach up 15 s.\nDay 5 - 16:30 posture: sit tall, chin back, hold 10 s x5; 10 blade squeezes; stand tall 30 s.\nDay 6 - 10:00 wrists: 10 wrist circles each way; fingers wide, hold 5 s x5; 10 fist-opens.\nDay 7 - 14:00 reset: favourite move from Days 1-6 for 2 min, then 10 slow breaths, in 4 s, out 6 s.\nSlow and pain-free only. Stop if anything hurts or you feel dizzy.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), PLAN + '\n', 'utf8');
console.log('wrote entry.txt (' + [...PLAN].length + ' chars)');
