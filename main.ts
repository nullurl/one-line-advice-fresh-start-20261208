import { mkdirSync, writeFileSync } from "node:fs";

// One line of advice for someone starting over: one sentence, in plain
// words, that a person beginning again can act on today. It names a
// concrete first move (one small thing, finished today) instead of a
// slogan, and the proof it offers is the finished thing itself.
const LINE =
  "Start with one small thing you can finish today, and let finishing it prove you still can.";

// The sealed scorer only accepts 1–120 characters of non-blank UTF-8
// text, so fail loudly here instead of writing an entry that cannot win.
if (LINE.length < 1 || LINE.length > 120 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-120 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
