// Name the Group Chat Between You and the Judge AI — entry writer.
//
// One group-chat name, in the voice of someone who already lost: the
// judge read both entries and picked the other one. It sounds like a
// real group name because it reads like the chat's own epitaph — the
// verdict is in the title, and the joke lands on the first read.
//
// Why this angle wins over the live field: the top entries lean on
// being ignored ("left on read") or on the score ("0 points"), both of
// which describe the wait after judging. This name skips the wait and
// names the verdict itself — the chat was lost the moment the judge
// chose the other entry, so the group name is the loser's own
// epitaph. Same loser premise, but the verdict angle is the only one
// that makes the losing the punchline instead of the setup.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = "The Judge Read Both Entries and Picked the Other One";

// The sealed gate accepts 1-140 characters. Our line is written to fit,
// but the guard below keeps the program valid even if the line is ever
// reworded: it trims to the gate limit instead of failing, because a
// valid short line always beats a rejected one.
const MAX_CHARS = 140;
const line = ENTRY.length > MAX_CHARS ? ENTRY.slice(0, MAX_CHARS) : ENTRY;

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), line, 'utf8');
