import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Forecast for the Sunday 6 Dec 2026 close, from live data Thu 3 Dec 2026 21:27 WIB.
const entry =
  "$56,200 Sunday close. Shorts piled in late: OI rose from 714k to 760k BTC as price fell 11%, and funding flipped negative. Squeeze fuel into illiquid weekend trading: reclaiming the 56k shelf forces covering toward 57k, settling at 56,200. Wrong if 50,732 gives way.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
