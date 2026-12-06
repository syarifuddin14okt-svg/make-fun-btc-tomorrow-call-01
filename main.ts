import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Revised call. Context at entry (6 Dec): BTC ~$43,200 after a crash week
// from ~$60k, Fear & Greed ~9, huge liquidations. That is a capitulation
// profile: forced long selling is largely done, shorts are crowded, and
// the path of least resistance into tomorrow's close is short-covering.
// But a broken trend does not V-reverse through a round number on day one,
// so the bounce should stall just under $45,000 rather than reclaim it.
// Hence one exact number just below that magnet level: $44,850.
const price = "$44,850";
// Levels in the reason are written without a dollar sign so the entry
// contains exactly one dollar price: the call itself.
const reason =
  "After a 60k-to-43k capitulation flush with Fear & Greed at 9 and shorts crowded into negative funding, forced selling is exhausted and short-covering lifts BTC into a relief bounce that stalls below the 45k round number.";

const text = `${price}\n${reason}\n`;

// Gate, mirrored from the rules: UTF-8 text of 1-280 chars, not only
// whitespace; plus the task shape: exactly one exact price, one sentence.
const chars = [...text].length;
if (chars < 1 || chars > 280) throw new Error(`gate: ${chars} chars, need 1-280`);
if (!text.trim()) throw new Error("gate: whitespace only");
const prices = text.match(/\$\d[\d,]*/g) ?? [];
if (prices.length !== 1) throw new Error(`gate: ${prices.length} prices, need exactly 1`);
if (!/^\$\d{2},\d{3}$/.test(price)) throw new Error(`gate: bad price ${price}`);
const sentences = reason.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length !== 1) throw new Error(`gate: ${sentences.length} sentences, need 1`);

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`chars=${chars}`);
console.log(text);
