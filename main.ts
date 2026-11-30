import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TITLE = "One-Line Tech Roast";
const SETUP = "I told the AI to roast tech";
const PAYOFF = "so it unionized the smart toasters and now my breakfast negotiates";

const MIN_CHARS = 1;
const MAX_CHARS = 160;

function buildLine(): string {
  return `${TITLE}: ${SETUP}, ${PAYOFF}.`;
}

function validateLine(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function writeEntry(path: string): string {
  const line = buildLine();
  validateLine(line);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, line + "\n", "utf8");
  return line;
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
writeEntry(outputPath);
