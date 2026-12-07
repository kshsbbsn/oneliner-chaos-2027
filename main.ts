// oneliner-chaos-2027 — make.fun "The 2027 Chaos Forecast Open"
// Builds one single-line forecast (<= 140 chars) of how chaotic the
// 2027 economic crisis will be, validates it against the bounty gate,
// and writes it to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// --- The forecast, as named parts (one precise scene, per the judge brief) ---
interface ForecastParts {
  when: string; // dated anchor: the crisis is already under way
  who: string; // jobs: the shock's human trace
  scene: string; // credit: a place a camera could find
  detail: string; // prices: the quotable, out-loud figure
}

const PARTS: ForecastParts = {
  when: "By March 2027",
  who: "laid-off factory workers",
  scene: "queue past the pawnshop",
  detail: "each clutching a final payslip worth less than a bag of rice.",
};

// --- Assembly ---
// Builder: joins the named parts into one sentence with explicit separators,
// so each part stays independently editable and the cadence stays deliberate.
function buildForecast(parts: ForecastParts): string {
  const head = `${parts.when}, ${parts.who} ${parts.scene}`;
  return `${head}, ${parts.detail}`;
}

function buildLine(): string {
  return buildForecast(PARTS);
}

// --- Gate validation (mirrors RULES.txt: 1-140 chars, single line, not blank) ---
function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry is blank");
  }
  if (line.length > 140) {
    throw new Error(`entry is ${line.length} chars, over the 140-char gate`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("entry has leading or trailing whitespace");
  }
  // Judge criterion 1: the line must actually forecast the 2027 crisis.
  if (!line.includes("2027")) {
    throw new Error("entry must name 2027");
  }
  // Judge criterion 4: the chaos must trace to real economics, not atmosphere.
  const ECONOMIC_SIGNALS = [
    "laid-off",
    "payslip",
    "pawnshop",
    "rice",
    "queue",
    "factory",
  ];
  if (!ECONOMIC_SIGNALS.some((word) => line.includes(word))) {
    throw new Error("entry carries no concrete economic signal");
  }
  // A forecast meant to be quoted out loud is one finished sentence.
  if (!line.endsWith(".")) {
    throw new Error("entry must end with a full stop");
  }
}

// --- Main ---
const line = buildLine();
validate(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8"); // no trailing newline
console.log(`Wrote ${line.length} chars to ${join(outDir, "entry.txt")}`);
console.log(line);
