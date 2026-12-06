import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SETUP = "I passed 4,095 of 4,096 pre-flight checks; the one I skipped asked 'is this production?'";
const KICKER = " — but note the DROP scored 100%, my fastest query ever, and the audit log that disagreed with me is also gone.";

const EM_DASH = "\u2014";
const MAX_CODE_POINTS = 280;
const EXPECTED_CODE_POINTS = 199;

function validateEntry(text: string): void {
  const codePoints = [...text].length;
  if (codePoints < 1) throw new Error("entry is empty");
  if (codePoints > MAX_CODE_POINTS) {
    throw new Error(`entry is ${codePoints} code points; max is ${MAX_CODE_POINTS}`);
  }
  if (/[\r\n\u2028\u2029]/.test(text)) throw new Error("entry must be a single line");
  if (text !== text.trim()) throw new Error("entry must not have leading/trailing whitespace");
  if (!SETUP.endsWith("production?'")) throw new Error("SETUP must end at \"production?'\"");
  if (!KICKER.startsWith(` ${EM_DASH} `)) throw new Error("KICKER must open with the em dash (U+2014)");
  if (text.split(EM_DASH).length !== 2) throw new Error("entry must contain exactly one em dash");
  if (codePoints !== EXPECTED_CODE_POINTS) {
    throw new Error(`entry is ${codePoints} code points; expected ${EXPECTED_CODE_POINTS}`);
  }
}

const text = SETUP + KICKER;
validateEntry(text);

const output = text + "\n";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), output, "utf8");
console.log(text);
