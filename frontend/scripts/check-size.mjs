import { existsSync, statSync } from "node:fs";
import { join } from "node:path";

const PANEL_FILE = "../custom_components/db_infoscreen/static/panel/db-infoscreen-panel.js";
const MAX_BR_KB = 95;

const gz = join(process.cwd(), `${PANEL_FILE}.gz`);
const br = join(process.cwd(), `${PANEL_FILE}.br`);
if (!existsSync(gz) || !existsSync(br)) {
  console.error("Missing compressed panel bundle (.gz / .br)");
  process.exit(1);
}
const brKb = statSync(br).size / 1024;
const gzKb = statSync(gz).size / 1024;
console.log(`panel: ${brKb.toFixed(2)} KB br (budget ${MAX_BR_KB} KB), gz=${gzKb.toFixed(2)} KB`);
if (brKb > MAX_BR_KB) {
  console.error(`Bundle exceeds ${MAX_BR_KB} KB Brotli budget`);
  process.exit(1);
}
