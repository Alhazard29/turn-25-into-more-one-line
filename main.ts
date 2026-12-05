// make.fun entry: Turn $25 Into More in 7 Days: One Line
// Title: The Cloudy Twin
// Writes the one-line plan to entry.txt in the output folder (no trailing line break).
// Standard library only. Never touches the output folder's permissions or owner.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = `Mon 8am: $9 wet sandpaper, $8 polish, $8 UV clear coat. Knock where the driveway car has yellow headlights: buff one lens free, $35 does the pair, 30 min. 3 Mon, 4/day Tue-Sun = 27 pairs, $945. No yes by noon: $20 a pair at the taxi rank.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
