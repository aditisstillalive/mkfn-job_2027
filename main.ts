// Your Job in 2027: The Sharpest Line — make.fun entry.
// Writes one line, a prediction-roast of what AI does to one specific job by 2027, to
// /output/entry.txt (gate: 1 to 140 characters of UTF-8, not only white space).
//
// Judge's order: (1) names the job and what AI does to it by 2027, (2) a detail only someone who
// does that work would think of, (3) hits in one beat, clear on first read, (4) tight, no second
// joke, (5) true to how the work is really done.
//
// Candidates drafted:
//   1. "By 2027 call-center agents get paid to insist 'I'm a real person,' and nobody believes them."
//      (chilling, but the detail is generic)
//   2. "By 2027 every translator is a 'post-editor,' paid a third of the rate to fix the AI's drafts."
//      (true to the trade's MTPE rates, but more complaint than punch)
//   3. "By 2027 a copywriter's day rate is for deleting 'delve' from AI drafts."
//      (funny, but the detail is about AI, not about copywriting)
//   4. "By 2027 junior associates won't draft briefs; they'll bill $400 an hour checking that the
//      AI's cited cases actually exist."
//      (real: courts have already sanctioned filings with invented citations; billing is the
//      associate's whole life; funny and chilling in one beat)
//   5. "By 2027 wedding photographers are hired only to prove the couple was really there."
//      (clean, but the job's own craft is missing)
// Pass 1 picked #4.
// Pass 2, after re-reading criteria 3-4 ("clear on first read", "no padding, no setup"): "won't
// draft briefs;" was a setup clause, and "junior associates" alone may not say law to every reader.
// "Law-firm associates" names the job outright; the billing rate and the citation check do the rest.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

const line =
  "By 2027 law-firm associates bill $400 an hour to confirm the cases the AI cited actually exist.";

function check(text: string): void {
  const chars = [...text].length;
  if (text.trim().length === 0 || chars > MAX_CHARS) throw new Error(`fails the gate: ${chars} chars`);
  if (/\n/.test(text)) throw new Error("must be one line");
}

check(line);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`${[...line].length} chars: ${line}`);
