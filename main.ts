// Late Again: Funniest One-Line Excuse
// Program/v1 entry: writes exactly one line (1-159 chars) to /output/entry.txt.
//
// Method: thirteen candidate excuses were drafted, then eliminated pairwise
// against the published judge brief, in its own order. The R2 audit added
// a thirteenth candidate that reframes punctuality itself as a pending
// bureaucratic decision, and re-ran the elimination:
//   1. reads as an excuse for being late to work, funny in one line
//   2. earns its laugh in the words, no setup or explanation needed
//   3. keeps a straight face, like something said to a boss
//   4. finds a premise the field is unlikely to use (not alarm/traffic/dog)
//   5. stays tight, nothing bolted on
// The scores below record that elimination; the winner is written out.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

type Candidate = {
  line: string;
  // [excuseAndFunny, laughInWords, straightFace, unlikelyPremise, tight]
  scores: [number, number, number, number, number];
  note: string;
};

const candidates: Candidate[] = [
  {
    line: "Sorry I'm late — I was twelve minutes early yesterday and assumed the balance carried over.",
    scores: [4, 4, 4, 4, 5],
    note: "Time-banking logic; elegant, but a quip more than a scene.",
  },
  {
    line: "Sorry I'm late — security stopped me because my badge photo looks like someone who arrives on time, and proving it was me took twenty minutes.",
    scores: [5, 5, 5, 4, 4],
    note: "Workplace security scene; the joke is about lateness itself, and the twenty minutes makes the delay concrete.",
  },
  {
    line: "Sorry I'm late — I cut through the park and got adopted by a walking group that doesn't believe in exits.",
    scores: [5, 5, 3, 5, 4],
    note: "Most surreal premise; less straight-faced to a boss.",
  },
  {
    line: "Sorry I'm late — my smart lock locked me out, then asked me to rate the experience before it would discuss re-entry.",
    scores: [4, 5, 4, 4, 4],
    note: "Modern tech punch; smart-home premise is likelier in the field.",
  },
  {
    line: "Sorry I'm late — I arrived early, got sent for chairs, and came back to find I'd been promoted to late.",
    scores: [4, 4, 4, 4, 4],
    note: "Early-causes-late paradox; 'promoted to late' is slightly forced.",
  },
  {
    line: "Sorry I'm late — I walked into the wrong meeting, stayed out of politeness, and I now work in Logistics.",
    scores: [4, 5, 4, 5, 4],
    note: "Big escalation, but he is already at work, so the lateness blurs.",
  },
  {
    line: "Sorry I'm late — the dentist numbed half my face, and I had to wait until 'sorry' stopped sounding sarcastic.",
    scores: [3, 5, 4, 5, 4],
    note: "Explains a late apology more than a late arrival.",
  },
  {
    line: "Sorry I'm late — I stopped to help a man move a sofa, and by the time we finished I legally lived there.",
    scores: [4, 5, 3, 5, 4],
    note: "Absurd escalation; helping with furniture is a weak cause.",
  },
  {
    line: "Sorry I'm late — a street performer chose me as his volunteer, and the crowd refused to accept a substitute.",
    scores: [5, 4, 4, 5, 4],
    note: "Visual and clear; the crowd beat is one step less personal.",
  },
  {
    line: "Sorry I'm late — a crossing guard waved me through, then changed his mind for dramatic effect.",
    scores: [5, 4, 4, 4, 5],
    note: "Tight, but commute-adjacent and the laugh is smaller.",
  },
  {
    line: "Sorry I'm late — I got stuck in a revolving door with a man who treated every rotation as a fresh negotiation.",
    scores: [5, 4, 3, 5, 4],
    note: "Original image; needs a beat of picturing before it lands.",
  },
  {
    line: "Sorry I'm late — my calendar said 'no meetings today' in a tone I chose to trust.",
    scores: [4, 4, 4, 3, 5],
    note: "Calendar premises are likely common in this field.",
  },
  {
    line: "Sorry I'm late — I arrived on time; my arrival is still under review.",
    scores: [5, 5, 5, 5, 5],
    note: "R2 winner: deadpan paradox in 69 chars — he was punctual, yet the lateness is procedural; no commute, alarm, or pet premise, and nothing bolted on.",
  },
];

// Pairwise elimination following the brief's order: the first criterion
// where two lines differ decides, unless a later one differs by much more.
function beats(a: Candidate, b: Candidate): boolean {
  for (let i = 0; i < a.scores.length; i++) {
    const diff = a.scores[i] - b.scores[i];
    if (diff === 0) continue;
    if (Math.abs(diff) === 1) {
      // A later criterion overrides a one-point gap only when the line
      // that lost this criterion wins a later one by two or more.
      const earlyLoserWinsLater = a.scores.slice(i + 1).some((s, j) => {
        const laterDiff = s - b.scores[i + 1 + j];
        return diff > 0 ? laterDiff <= -2 : laterDiff >= 2;
      });
      if (earlyLoserWinsLater) return diff < 0;
    }
    return diff > 0;
  }
  // Exact tie: the smaller text wins, mirroring the event's tie-break.
  return a.line.length < b.line.length;
}

let winner = candidates[0];
for (const challenger of candidates.slice(1)) {
  if (beats(challenger, winner)) winner = challenger;
}

const line = winner.line;
if (line.length < 1 || line.length > 159 || line.trim().length === 0) {
  throw new Error(`entry line out of gate range: ${line.length} chars`);
}

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line, "utf8");
console.log(`wrote ${line.length} chars to ${outPath}`);
console.log(line);
