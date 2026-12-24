import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
fs.mkdirSync(path.join(root, "demo/bundle"), { recursive: true });
fs.copyFileSync(path.join(root, "tests/fixtures/demo-data.json"), path.join(root, "demo/demo-data.json"));
const src = path.join(root, "custom_components/db_infoscreen/static/panel/db-infoscreen-panel.js");
if (fs.existsSync(src)) fs.copyFileSync(src, path.join(root, "demo/bundle/db-infoscreen-panel.js"));
console.log("Synced db-infoscreen demo-data.json and panel bundle");
