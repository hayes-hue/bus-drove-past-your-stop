import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry, I saw you waving, but the lady in 4B had just rung twice, the timetable said I was already six minutes late, and stopping would have meant admitting I'd been treating your stop as a suggestion all week.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n");
