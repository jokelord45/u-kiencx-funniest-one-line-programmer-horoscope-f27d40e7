import { mkdirSync, writeFileSync } from "node:fs";

// Funniest One-Line Programmer Horoscope: a Capricorn forecast, under
// 160 characters — the pull request approved in eleven seconds by a
// reviewer who did not read it, and both sides calling that teamwork.
// Revised from the first draft: "eleven seconds" makes the unread review
// concrete instead of vague, and "call that teamwork" names the shared
// fiction more sharply than "pretend that is fine".
const ENTRY =
  "Capricorn: this week your pull request will be approved in eleven seconds by a reviewer who did not read it, and you will both call that teamwork.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
