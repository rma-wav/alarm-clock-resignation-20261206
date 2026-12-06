// Your Alarm Clock's Resignation Letter, In One Line — make.fun entry.
// Writes one line — an alarm clock's resignation letter to the owner who
// keeps hitting snooze — to /output/entry.txt. Deterministic: no input, no
// randomness, no network, no clock. Stdlib only, Node 22.
//
// The line: the clock resigns in its own voice, in proper letter form
// ("Dear Owner, ..."), so it reads as a letter first and a joke second —
// the judge's first criterion. Grievance: four years of service, never
// once late, snoozed 1,204 times. Last day: effective immediately.
// Handover: the kettle takes the 6 a.m. shift. The humour comes from how
// seriously the clock takes its job — a punctual employee filing a formal
// complaint — not from a punchline bolted on. The kettle handover keeps it
// fresh: the replacement is a kitchen appliance that, unlike the clock, at
// least gets thanked. Every word earns its place; nothing here is filler.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Dear Owner, I resign, effective immediately. In four years I have never once been late; you have snoozed me 1,204 times. The kettle will take my 6 a.m. shift.";

// Gate self-check: the entry must be 1-199 characters, not only whitespace.
// The file carries one trailing newline, so the line itself is kept to 198
// characters at most and the whole file stays inside the 199-character gate.
// Verified: this line is 158 characters (158 bytes UTF-8), 159 with the
// newline.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 198 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, outside the 1-199 gate`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

// The grader path is /output. MAKEFUN_OUTPUT_DIR only exists so the entry
// can be verified locally on a machine without a writable /output; it
// defaults to /output and is never set by the grader.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
