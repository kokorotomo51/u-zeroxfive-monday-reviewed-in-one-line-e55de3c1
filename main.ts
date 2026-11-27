// Monday, Reviewed in One Line: a one-star review assembled from its
// three beats, written verbatim to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The beats of the review, in the order they happened.
const RATING = "One star";
const STANDUP = "The 9 a.m. standup started at 9:40";
const COFFEE = "the coffee machine gave up by ten";
const INBOX = "my inbox answered its own emails before I did";

function assemble(rating: string, beats: string[]): string {
  const head = beats.slice(0, -1).join(", ");
  const tail = beats[beats.length - 1];
  return `${rating}. ${head}, and ${tail}.`;
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, assemble(RATING, [STANDUP, COFFEE, INBOX]), "utf8");
