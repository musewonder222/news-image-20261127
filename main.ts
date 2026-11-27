// News image entry for 27 November 2026 (make.fun news-image-20261127).
// The poster beside this file, entry.png, sums up that one day's world news:
// two Italian technicians killed by drone debris in Kuwait, the EU summit
// ending without a deal on a loan for Ukraine, New Zealand's coalition
// falling one seat short, a Bangkok refinery blast, the Thanksgiving storm
// in the United States, and South Korea returning rescued North Korean
// fishermen. This program copies that poster to the output location.
//
// Local check:  MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const posterPath = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// A fresh output folder may not exist yet, so create it before copying;
// copyFileSync on its own would fail with ENOENT in that case.
mkdirSync(outDir, { recursive: true });
copyFileSync(posterPath, join(outDir, 'entry.png'));
