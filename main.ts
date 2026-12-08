import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// One short joke about office life.
// Craft: the voice is a real coworker reporting a standup, not a
// comedian telling a joke. The twist is earned by the setup: nine
// people say "no blockers" in unison while the one fact everyone
// can see — the build, red since Tuesday — says otherwise. The
// comedy is the gap between the ritual and the reality, and the
// line never leaves the office to find its punchline.
const standup = Object.freeze({
  ritualMinutes: 15,
  people: 9,
  chorus: "no blockers",
  brokenThing: "the build",
  brokenSince: "Tuesday",
});

function renderStandup(s: typeof standup): string {
  const ritual = `Our standup is ${s.ritualMinutes} minutes of ${s.people} people saying '${s.chorus}'`;
  const reality = `while ${s.brokenThing} has been red since ${s.brokenSince} and nobody has mentioned it`;
  return `${ritual} ${reality}.`;
}

async function main(): Promise<void> {
  const text = renderStandup(standup);
  const limit = 280;
  if (text.length < 1 || text.length > limit) {
    throw new Error(`entry must be 1-${limit} chars, got ${text.length}`);
  }
  if (text.split("\n").length !== 1) {
    throw new Error("entry must be a single line");
  }
  const outDir = "/output";
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, "entry.txt"), text, "utf8");
  console.log(text);
}

await main();
