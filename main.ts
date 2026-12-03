// Mini entry: "Funniest Late Excuse: One Sentence, Judged".
// Writes one sentence — the funniest excuse for arriving late to a
// meeting — to entry.txt inside the output directory.
//
// How the joke is built (one sentence, twist at the end):
//   - It opens as a perfectly ordinary excuse ("Sorry I'm late —
//     I left on time"), so the listener expects traffic or an alarm.
//   - It then escalates into something wildly improbable: the GPS
//     has fallen in love with a roundabout and refuses to leave it.
//   - The payoff lands in the final clause: the narrator only
//     escapes by promising the GPS a romantic anniversary return,
//     treating a piece of navigation software like a jealous partner.
//   - Concrete detail (fourteen laps around the roundabout, the
//     anniversary promise) and a spoken, blurted rhythm keep it
//     talking, not a setup-and-punchline gag.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Sorry I'm late — I left on time, but my GPS fell in love with a roundabout and circled it fourteen times until I promised we'd come back for our anniversary.";

// Gate guard: the sealed scorer only accepts entry.txt as UTF-8 text of
// 1–199 characters, not only whitespace. Fail loudly here instead of
// shipping an entry the gate would refuse.
if (SENTENCE.trim().length === 0) {
  throw new Error("entry sentence is blank");
}
if ([...SENTENCE].length < 1 || [...SENTENCE].length > 199) {
  throw new Error(
    `entry sentence must be 1–199 characters, got ${[...SENTENCE].length}`,
  );
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(import.meta.dirname ?? process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
