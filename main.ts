// Rapid BTC Call Sprint — u-anii-rapid-btc-call-sprint-5befcdb8
//
// Writes one committed one-line Bitcoin price call to /output/entry.txt.
// Deterministic: no clock, no network, no randomness — the same call is
// written on every run, so both grading runs produce identical output.
//
// The call (champion of a 12-candidate internal tournament judged on the
// competition rubric: single-line call, committed direction + level +
// timeframe, real signal, sharp wording, believable after a 13% one-day /
// 19% one-week drop below $46,000):
//   "Bitcoin reclaims $48,000 by Sunday: forced sellers are exhausted and
//    the 13% flush just cleared a week of leveraged longs."
// It commits to a direction (up), a level ($48,000) and a timeframe
// (by Sunday), names the signal (forced selling exhausted, leveraged
// longs flushed), and stays believable: a ~4% bounce off a capitulation
// flush, not a fantasy number.

import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "Bitcoin reclaims $48,000 by Sunday: forced sellers are exhausted and the 13% flush just cleared a week of leveraged longs.";

// Guard the competition contract before writing: one line, 1-160 chars,
// no trailing newline. A violation fails loudly instead of silently
// submitting an entry the judge cannot score.
if (CALL.length < 1 || CALL.length > 160 || CALL.includes("\n")) {
  throw new Error(
    `CALL violates the one-line contract: ${CALL.length} chars, newline=${CALL.includes("\n")}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL, "utf8");
console.log(`Wrote ${CALL.length} characters to /output/entry.txt`);
