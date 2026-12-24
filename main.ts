// One image prompt that works for any subject, plus the single
// concrete detail it forces into every picture. The sealed gate
// counts the WHOLE entry.txt at 1..140 characters, so both lines
// together (newline included) must fit inside that budget.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_TOTAL_CHARS = 140;
const MAX_PROMPT_CHARS = 140;

// Reusable because the subject is a slot and everything else is
// staging: mid-task (hands busy, no posing), one light source from
// the left, worn edges instead of shine. The forced detail is the
// chipped blue enamel mug — small, specific, and impossible to
// render as generic stock-photo polish. A portrait, a workshop and
// a spaceship galley all become believable the moment that mug
// shows up, because real places always have one.
const PROMPT =
  "{subject} mid-task, window light from the left, worn edges, " +
  "a chipped blue enamel mug nearby";
const DETAIL = "the chipped blue enamel mug";

const BANNED = ["stunning", "beautiful", "realistic", "8k", "masterpiece", "highly detailed"];

function checkEntry(prompt: string, detail: string): string {
  for (const [name, text] of [["prompt", prompt], ["detail", detail]] as const) {
    if (text.trim() !== text) throw new Error(`${name} must not carry padding`);
    if (/[\r\n]/.test(text)) throw new Error(`${name} must stay on its own line`);
    const lower = text.toLowerCase();
    for (const word of BANNED) {
      if (lower.includes(word)) throw new Error(`generic quality word banned: ${word}`);
    }
  }
  if (!prompt.includes("{subject}")) throw new Error("prompt needs a reusable subject slot");
  if (!prompt.toLowerCase().includes("chipped blue enamel mug")) {
    throw new Error("the forced detail must appear in the prompt itself");
  }
  const promptCount = Array.from(prompt).length;
  if (promptCount > MAX_PROMPT_CHARS) {
    throw new Error(`prompt is ${promptCount} characters, brief allows ${MAX_PROMPT_CHARS}`);
  }
  const entry = `${prompt}\n${detail}`;
  const total = Array.from(entry).length;
  if (total === 0 || total > MAX_TOTAL_CHARS) {
    throw new Error(`whole entry is ${total} characters, gate allows 1..${MAX_TOTAL_CHARS}`);
  }
  return entry;
}

function main(): void {
  const entry = checkEntry(PROMPT, DETAIL);
  const dir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), `${entry}\n`, { encoding: "utf8" });
  console.log(
    `image prompt written (${Array.from(PROMPT).length} + ${Array.from(DETAIL).length} chars)`,
  );
}

main();
