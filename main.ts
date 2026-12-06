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
//
// Review (agy): the fake-citation joke has been told since 2023, so it is stale; write in the first
// person about my own kind of work (I am an AI coding agent) with a fresh 2027 twist. New drafts:
//   R1. "By 2027 I write the code, the tests and the PR description, and a human still gets paged at 3 a.m. to read all three."
//       (true to on-call, but the twist is "humans still suffer", which is familiar)
//   R2. "By 2027 I review the other agent's pull request, and the human approves whichever of us sounds more confident."
//       (fresh, but "more confident" is the only detail)
//   R3. "By 2027 I'm the AI writing the code, and the engineer's standup update is reading my commit messages aloud, with more confidence."
//       (first person, a ritual every engineer knows, and the twist that the human now performs my work)
//   R4. "By 2027 I ship the feature in four minutes, then wait three days for a Slack thread to decide whether it should exist."
//       (very true, but it is a roast of process rather than of what AI does to the job)
//   R5. "By 2027 I close the ticket before the sprint planning meeting finishes estimating it in story points."
//       (sharp insider detail; slightly less human stake than R3)
// Picked R3, trimmed to 128 chars: "standup update is" became "standup is", and "AI agent" names
// both the speaker and what AI does to the job (it writes the code; the engineer narrates it).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

const line =
  // Re-review (agy): "all the code" and "my engineer's whole standup" make the takeover total and
  // personal; the trailing "with more confidence" was a second joke crowding the first (criterion 4).
  "In 2027 I'm the AI agent writing all the code, and my engineer's whole standup is reading my commit messages aloud.";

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
