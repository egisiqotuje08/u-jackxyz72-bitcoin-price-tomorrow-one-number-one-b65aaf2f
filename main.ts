// Bitcoin Price Tomorrow: One Number, One Call — entry program.
// Writes the one-price call to /output/entry.txt exactly as judged:
// at most 280 characters, one line, no trailing newline, exactly
// one BTC price number in the text. The program re-reads its own
// output and fails loudly if the gate shape breaks.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One number, dated flow drivers, invalidation as a condition not a price.
const TEXT = "$39,500. The $3.79B Dec 4-5 liquidation flush and November's -$6.20B ETF outflow leave no spot bid, so thin Sunday books slide through Saturday's low by the 00:00 UTC close; invalid on a daily close back above Saturday's closing level.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
const path = join(outDir, 'entry.txt');
writeFileSync(path, TEXT, 'utf8');

const back = readFileSync(path, 'utf8');
const chars = [...back].length;
if (back !== TEXT) throw new Error('entry.txt changed on write');
if (chars < 1 || chars > 280) throw new Error(`entry is ${chars} characters, gate wants 1..280`);
if (back.includes('\n') || back.includes('\r')) throw new Error('entry must be one line');
const prices = back.match(/\$\d{2},\d{3}/g) ?? [];
if (prices.length !== 1) throw new Error(`entry holds ${prices.length} price numbers, gate wants exactly 1`);
console.log(`entry.txt written: ${chars} characters, one price ${prices[0]}`);
