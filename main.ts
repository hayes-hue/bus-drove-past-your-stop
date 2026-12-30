import { mkdirSync, writeFileSync } from "node:fs";

const excuseParts = [
  "Sorry, I saw you waving, but the lady in 4B had just rung twice, ",
  "the timetable said I was already six minutes late, and stopping would ",
  "have meant admitting I'd been treating your stop as a suggestion all week.",
];
const excuse = excuseParts.join("");

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, `${excuse}\n`);
